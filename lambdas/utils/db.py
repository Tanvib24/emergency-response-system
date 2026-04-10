"""
DynamoDB helper utilities — thin wrappers to keep Lambda code clean.
"""
import os
import boto3
from typing import Optional, List, Dict
from boto3.dynamodb.conditions import Attr

# AWS_REGION is automatically set by Lambda runtime
dynamodb = boto3.resource("dynamodb")

AMBULANCES_TABLE = os.environ.get("AMBULANCES_TABLE", "Ambulances")
REQUESTS_TABLE = os.environ.get("REQUESTS_TABLE", "Requests")


def get_ambulances_table():
    return dynamodb.Table(AMBULANCES_TABLE)


def get_requests_table():
    return dynamodb.Table(REQUESTS_TABLE)


def get_available_ambulances() -> List[Dict]:
    """
    Scan for AVAILABLE ambulances using GSI on status.
    Cost note: GSI scan is cheap at low data volumes (<25 items typical).
    """
    table = get_ambulances_table()
    response = table.query(
        IndexName="status-index",
        KeyConditionExpression=boto3.dynamodb.conditions.Key("status").eq("AVAILABLE"),
    )
    return response.get("Items", [])


def get_request(request_id: str) -> Optional[Dict]:
    table = get_requests_table()
    response = table.get_item(Key={"request_id": request_id})
    return response.get("Item")


def get_ambulance(ambulance_id: str) -> Optional[Dict]:
    table = get_ambulances_table()
    response = table.get_item(Key={"ambulance_id": ambulance_id})
    return response.get("Item")
