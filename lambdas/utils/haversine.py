"""
Haversine formula — calculates great-circle distance between two GPS points.
No external API calls. Pure math. Zero cost.
"""
import math


def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """
    Returns distance in kilometers between two lat/lng coordinates.
    Uses the Haversine formula.
    """
    R = 6371  # Earth radius in km

    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)

    a = (
        math.sin(d_phi / 2) ** 2
        + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

    return R * c


def estimate_eta_minutes(distance_km: float, avg_speed_kmh: float = 40) -> int:
    """
    Rough ETA estimate. avg_speed_kmh=40 accounts for city traffic.
    No API needed for initial estimate.
    """
    return max(1, round((distance_km / avg_speed_kmh) * 60))
