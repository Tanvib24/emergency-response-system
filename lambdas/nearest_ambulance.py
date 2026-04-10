"""
GET /nearest-ambulance?lat=XX&lng=YY
- Lightweight lookup — no assignment, no Location Service call
- Useful for UI preview before user confirms emergency
- Pure Haversine — zero API cost
"""
import json
import logging
from decimal import Decimal

from utils.haversine import haversine_km, estimate_eta_minutes
from utils.db import get_available_ambulances

logger = logging.getLogger()
logger.setLevel(logging.INFO)


def lambda_handler(event, context):
    params = event.get("queryStringParameters") or {}
    try:
        user_lat = float(params["lat"])
        user_lng = float(params["lng"])
    except (KeyError, ValueError, TypeError):
        return {
            "statusCode": 400,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps({"error": "Query params 'lat' and 'lng' are required"}),
        }

    ambulances = get_available_ambulances()
    if not ambulances:
        return {
            "statusCode": 503,
            "headers": {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            },
            "body": json.dumps({"error": "No ambulances available"}),
        }

    # Rank all available ambulances by distance
    ranked = []
    for amb in ambulances:
        dist = haversine_km(user_lat, user_lng, float(amb["latitude"]), float(amb["longitude"]))
        ranked.append({
            "ambulance_id": amb["ambulance_id"],
            "distance_km": round(dist, 2),
            "eta_minutes": estimate_eta_minutes(dist),
            "latitude": float(amb["latitude"]),
            "longitude": float(amb["longitude"]),
        })

    ranked.sort(key=lambda x: x["distance_km"])
    nearest = ranked[0]

    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "GET,OPTIONS"
        },
        "body": json.dumps({
            "nearest": nearest,
            "all_available": ranked[:5],  # Return top 5 for UI display
        }),
    }
