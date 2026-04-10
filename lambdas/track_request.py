"""
GET /track/{request_id}
- Client polls every 10-15 seconds (NOT WebSocket — free tier friendly)
- Returns current ambulance location + updated ETA
- ETA recalculated using Haversine (no extra API calls)
- Route already cached from assignment — never calls Location Service again
"""
import json
import logging
from typing import Optional, Dict, Any
from decimal import Decimal

from utils.haversine import haversine_km, estimate_eta_minutes
from utils.db import get_request, get_ambulance

logger = logging.getLogger()
logger.setLevel(logging.INFO)


class DecimalEncoder(json.JSONEncoder):
    """DynamoDB returns Decimals — convert to float for JSON."""
    def default(self, obj):
        if isinstance(obj, Decimal):
            return float(obj)
        return super().default(obj)


def lambda_handler(event, context):
    request_id = event.get("pathParameters", {}).get("request_id")
    if not request_id:
        return {
            "statusCode": 400,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps({"error": "Missing request_id"}),
        }

    # Fetch request record
    request = get_request(request_id)
    if not request:
        return {
            "statusCode": 404,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps({"error": "Request not found"}),
        }

    ambulance_id = request.get("ambulance_id")
    ambulance = get_ambulance(ambulance_id) if ambulance_id else None

    if not ambulance:
        return {
            "statusCode": 200,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps({
                "request_id": request_id,
                "status": request.get("status"),
                "message": "Ambulance data unavailable",
            }),
        }

    # Recalculate ETA using Haversine — zero API cost
    user_lat = float(request["user_lat"])
    user_lng = float(request["user_lng"])
    amb_lat = float(ambulance["latitude"])
    amb_lng = float(ambulance["longitude"])

    current_distance = haversine_km(user_lat, user_lng, amb_lat, amb_lng)
    updated_eta = estimate_eta_minutes(current_distance)

    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "GET,OPTIONS"
        },
        "body": json.dumps({
            "request_id": request_id,
            "status": request.get("status"),
            "ambulance_id": ambulance_id,
            "ambulance_location": {
                "latitude": amb_lat,
                "longitude": amb_lng,
            },
            "distance_km": round(current_distance, 2),
            "eta_minutes": updated_eta,
            "route_summary": request.get("route_summary", ""),
            "last_updated": ambulance.get("last_updated"),
        }, cls=DecimalEncoder),
    }
