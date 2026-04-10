"""
POST /update-location
- Called by ambulance device every 30-60 seconds (NOT continuous streaming)
- Updates latitude/longitude in DynamoDB
- Simple, cheap — 1 DynamoDB write per update
"""
import json
import time
import logging
from decimal import Decimal

from utils.db import get_ambulances_table

logger = logging.getLogger()
logger.setLevel(logging.INFO)


def lambda_handler(event, context):
    try:
        body = json.loads(event.get("body", "{}"))
        ambulance_id = body["ambulance_id"]
        latitude = float(body["latitude"])
        longitude = float(body["longitude"])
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

    # Optional: validate ambulance exists before updating
    # Skipped here to save a DynamoDB read (cost optimization)

    table = get_ambulances_table()
    table.update_item(
        Key={"ambulance_id": ambulance_id},
        UpdateExpression="SET latitude = :lat, longitude = :lng, last_updated = :ts",
        ExpressionAttributeValues={
            ":lat": Decimal(str(latitude)),
            ":lng": Decimal(str(longitude)),
            ":ts": int(time.time()),
        },
    )

    logger.info(f"Location updated: {ambulance_id} → ({latitude}, {longitude})")

    return {
        "statusCode": 200,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "POST,OPTIONS"
        },
        "body": json.dumps({"message": "Location updated", "ambulance_id": ambulance_id}),
    }
