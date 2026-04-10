"""
Seed script — populates DynamoDB with sample ambulances for testing.
Run once: python seed_data.py
"""
import boto3
from decimal import Decimal

dynamodb = boto3.resource("dynamodb", region_name="ap-south-1")
table = dynamodb.Table("Ambulances")

ambulances = [
    {"ambulance_id": "AMB-001", "latitude": Decimal("28.6139"), "longitude": Decimal("77.2090"), "status": "AVAILABLE", "driver_name": "Raj Kumar"},
    {"ambulance_id": "AMB-002", "latitude": Decimal("28.6200"), "longitude": Decimal("77.2200"), "status": "AVAILABLE", "driver_name": "Priya Singh"},
    {"ambulance_id": "AMB-003", "latitude": Decimal("28.6050"), "longitude": Decimal("77.1950"), "status": "AVAILABLE", "driver_name": "Amit Sharma"},
    {"ambulance_id": "AMB-004", "latitude": Decimal("28.6300"), "longitude": Decimal("77.2300"), "status": "BUSY",      "driver_name": "Neha Gupta"},
    {"ambulance_id": "AMB-005", "latitude": Decimal("28.5900"), "longitude": Decimal("77.1800"), "status": "AVAILABLE", "driver_name": "Vikram Patel"},
]

with table.batch_writer() as batch:
    for amb in ambulances:
        batch.put_item(Item=amb)
        print(f"Seeded: {amb['ambulance_id']}")

print("Done. Ambulances table seeded.")
