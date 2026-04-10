"""
POST /request-emergency
- Accepts user GPS location
- Finds nearest AVAILABLE ambulance using Haversine (no API cost)
- Assigns ambulance, calls Location Service ONCE for accurate route
- Caches route in DynamoDB to avoid repeat calls
"""
import json
import uuid
import time
import os
import boto3
import logging
from typing import Optional, Dict, Tuple, List
from decimal import Decimal

from utils.haversine import haversine_km, estimate_eta_minutes
from utils.db import get_available_ambulances, get_ambulances_table, get_requests_table

logger = logging.getLogger()
logger.setLevel(logging.INFO)

location_client = boto3.client("location")
LOCATION_CALCULATOR = os.environ.get("LOCATION_CALCULATOR_NAME", "EmergencyRouteCalc")


def find_nearest_ambulance(user_lat: float, user_lng: float, ambulances: List[Dict]) -> Tuple[Optional[Dict], float]:
    """
    Pure Haversine search — zero API calls, zero cost.
    Returns (nearest_ambulance_dict, distance_km)
    """
    nearest = None
    min_distance = float("inf")

    for amb in ambulances:
        dist = haversine_km(
            user_lat, user_lng,
            float(amb["latitude"]), float(amb["longitude"])
        )
        if dist < min_distance:
            min_distance = dist
            nearest = amb

    return nearest, min_distance


def get_route_from_location_service(
    origin_lat: float, origin_lng: float,
    dest_lat: float, dest_lng: float
) -> Optional[Dict]:
    """
    Calls AWS Location Service ONCE per assignment.
    Result is cached in DynamoDB — never called again for same request.
    """
    try:
        response = location_client.calculate_route(
            CalculatorName=LOCATION_CALCULATOR,
            DeparturePosition=[origin_lng, origin_lat],   # [lng, lat] — AWS format
            DestinationPosition=[dest_lng, dest_lat],
            TravelMode="Car",
            CarModeOptions={"AvoidTolls": False},
        )
        summary = response["Summary"]
        return {
            "distance_km": round(summary["Distance"], 2),
            "duration_minutes": round(summary["DurationSeconds"] / 60, 1),
            "route_summary": f"{round(summary['Distance'], 1)}km via Location Service",
        }
    except Exception as e:
        logger.warning(f"Location Service call failed, falling back to Haversine: {e}")
        return None


def lambda_handler(event, context):
    try:
        body = json.loads(event.get("body", "{}"))
        user_lat = float(body["latitude"])
        user_lng = float(body["longitude"])
    except (KeyError, ValueError, TypeError) as e:
        return {
            "statusCode": 400,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "POST,OPTIONS"
            },
            "body": json.dumps({"error": f"Invalid input: {str(e)}"}),
        }

    # Step 1: Get available ambulances from DynamoDB
    ambulances = get_available_ambulances()
    if not ambulances:
        return {
            "statusCode": 503,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "POST,OPTIONS"
            },
            "body": json.dumps({"error": "No ambulances available right now"}),
        }

    # Step 2: Find nearest using Haversine — NO API call
    nearest_amb, haversine_dist = find_nearest_ambulance(user_lat, user_lng, ambulances)
    eta_minutes = estimate_eta_minutes(haversine_dist)

    # Step 3: Call Location Service ONCE for accurate route (cached immediately)
    route_data = get_route_from_location_service(
        float(nearest_amb["latitude"]), float(nearest_amb["longitude"]),
        user_lat, user_lng
    )

    if route_data:
        final_eta = int(route_data["duration_minutes"])
        route_summary = route_data["route_summary"]
        route_cached = True
    else:
        # Fallback to Haversine estimate if Location Service fails
        final_eta = eta_minutes
        route_summary = f"{round(haversine_dist, 1)}km (estimated)"
        route_cached = False

    # Step 4: Create request record
    request_id = f"REQ-{uuid.uuid4()}"
    ttl = int(time.time()) + (6 * 3600)  # Auto-expire after 6 hours (DynamoDB TTL)

    requests_table = get_requests_table()
    requests_table.put_item(Item={
        "request_id": request_id,
        "user_lat": Decimal(str(user_lat)),
        "user_lng": Decimal(str(user_lng)),
        "ambulance_id": nearest_amb["ambulance_id"],
        "status": "ASSIGNED",
        "eta_minutes": final_eta,
        "route_summary": route_summary,
        "route_cached": route_cached,
        "created_at": int(time.time()),
        "ttl": ttl,
    })

    # Step 5: Mark ambulance as BUSY
    ambulances_table = get_ambulances_table()
    ambulances_table.update_item(
        Key={"ambulance_id": nearest_amb["ambulance_id"]},
        UpdateExpression="SET #s = :busy",
        ExpressionAttributeNames={"#s": "status"},
        ExpressionAttributeValues={":busy": "BUSY"},
    )

    logger.info(f"Emergency assigned: {request_id} → {nearest_amb['ambulance_id']}, ETA {final_eta}min")

    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "POST,OPTIONS"
        },
        "body": json.dumps({
            "request_id": request_id,
            "ambulance_id": nearest_amb["ambulance_id"],
            "eta_minutes": final_eta,
            "distance_km": round(haversine_dist, 2),
            "route_summary": route_summary,
            "message": "Ambulance dispatched",
        }),
    }
