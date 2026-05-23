from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone
from typing import Any

from .database import connect


def normalize_city(value: str | None) -> str | None:
    if value is None:
        return None
    cleaned = value.strip()
    return cleaned or None


def row_to_ride(row: dict[str, Any], reviews: list[dict[str, Any]] | None = None) -> dict[str, Any]:
    ride = {
        "id": str(row["id"]),
        "driverId": str(row["driver_id"]),
        "driverName": row["driver_name"],
        "rating": row["rating"],
        "totalTrips": row["total_trips"],
        "carType": row["car_type"],
        "carNumber": row["car_number"],
        "departureTime": row["departure_time"],
        "arrivalTime": row["arrival_time"],
        "duration": row["duration"],
        "pricePerSeat": row["price_per_seat"],
        "availableSeats": row["available_seats"],
        "totalSeats": row["total_seats"],
        "from": row["from_city"],
        "to": row["to_city"],
        "date": row["ride_date"],
        "verified": bool(row["verified"]),
        "amenities": [item for item in row["amenities"].split(",") if item],
        "pickupPoint": row["pickup_point"],
        "dropPoint": row["drop_point"],
        "status": row["status"],
    }
    if reviews is not None:
        ride["reviews"] = reviews
    return ride


def list_rides(filters: dict[str, str]) -> list[dict[str, Any]]:
    clauses = ["r.status = 'active'"]
    params: list[Any] = []

    from_city = normalize_city(filters.get("from"))
    to_city = normalize_city(filters.get("to"))
    date = normalize_city(filters.get("date"))
    max_price = normalize_city(filters.get("max_price"))
    min_seats = normalize_city(filters.get("min_seats"))

    if from_city:
        clauses.append("LOWER(r.from_city) = LOWER(?)")
        params.append(from_city)
    if to_city:
        clauses.append("LOWER(r.to_city) = LOWER(?)")
        params.append(to_city)
    if date:
        clauses.append("r.ride_date = ?")
        params.append(date)
    if max_price:
        clauses.append("r.price_per_seat <= ?")
        params.append(int(max_price))
    if min_seats:
        clauses.append("r.available_seats >= ?")
        params.append(int(min_seats))

    sql = f"""
        SELECT r.*, u.name AS driver_name, d.rating, d.total_trips, d.verified, d.car_type, d.car_number
        FROM rides r
        JOIN drivers d ON d.id = r.driver_id
        JOIN users u ON u.id = d.user_id
        WHERE {" AND ".join(clauses)}
        ORDER BY r.ride_date ASC, r.departure_time ASC
    """
    with connect() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [row_to_ride(row) for row in rows]


def get_ride(ride_id: int) -> dict[str, Any] | None:
    with connect() as conn:
        row = conn.execute(
            """
            SELECT r.*, u.name AS driver_name, d.rating, d.total_trips, d.verified, d.car_type, d.car_number
            FROM rides r
            JOIN drivers d ON d.id = r.driver_id
            JOIN users u ON u.id = d.user_id
            WHERE r.id = ?
            """,
            (ride_id,),
        ).fetchone()
        if row is None:
            return None
        reviews = conn.execute(
            """
            SELECT id, reviewer_name AS name, rating, comment, review_date AS date
            FROM reviews
            WHERE ride_id = ?
            ORDER BY id DESC
            """,
            (ride_id,),
        ).fetchall()
    return row_to_ride(row, reviews)


def create_booking(payload: dict[str, Any]) -> dict[str, Any]:
    required = ["rideId", "passengerName", "passengerPhone", "seats", "paymentMethod"]
    missing = [field for field in required if not payload.get(field)]
    if missing:
        raise ValueError(f"Missing required field(s): {', '.join(missing)}")

    ride_id = int(payload["rideId"])
    seats = int(payload["seats"])
    if seats < 1:
        raise ValueError("Seats must be at least 1")

    with connect() as conn:
        ride = conn.execute("SELECT * FROM rides WHERE id = ?", (ride_id,)).fetchone()
        if ride is None:
            raise LookupError("Ride not found")
        if ride["available_seats"] < seats:
            raise ValueError("Not enough seats available")

        amount = ride["price_per_seat"] * seats
        cursor = conn.execute(
            """
            INSERT INTO bookings (
                ride_id, passenger_name, passenger_email, passenger_phone, seats,
                luggage, special_requests, payment_method, amount
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                ride_id,
                payload["passengerName"],
                payload.get("passengerEmail"),
                payload["passengerPhone"],
                seats,
                payload.get("luggage"),
                payload.get("specialRequests"),
                payload["paymentMethod"],
                amount,
            ),
        )
        conn.execute(
            "UPDATE rides SET available_seats = available_seats - ? WHERE id = ?",
            (seats, ride_id),
        )
        conn.execute(
            """
            UPDATE users
            SET total_bookings = total_bookings + 1
            WHERE phone = ?
            """,
            (payload["passengerPhone"],),
        )
        booking_id = cursor.lastrowid
        booking = conn.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,)).fetchone()
    return format_booking(booking)


def get_booking(booking_id: int) -> dict[str, Any] | None:
    with connect() as conn:
        booking = conn.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,)).fetchone()
    return format_booking(booking) if booking else None


def format_booking(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": str(row["id"]),
        "rideId": str(row["ride_id"]),
        "passengerName": row["passenger_name"],
        "passengerEmail": row["passenger_email"],
        "passengerPhone": row["passenger_phone"],
        "seats": row["seats"],
        "luggage": row["luggage"],
        "specialRequests": row["special_requests"],
        "paymentMethod": row["payment_method"],
        "status": row["status"],
        "amount": row["amount"],
        "serviceFee": row["service_fee"],
        "total": row["amount"] + row["service_fee"],
        "createdAt": row["created_at"],
    }


def request_otp(payload: dict[str, Any]) -> dict[str, Any]:
    phone = str(payload.get("phone", "")).strip()
    if len(phone) != 10 or not phone.isdigit():
        raise ValueError("Phone must be a 10 digit number")

    code = "123456"
    expires_at = (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()
    with connect() as conn:
        conn.execute(
            """
            INSERT INTO otp_codes (phone, code, name, expires_at)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(phone) DO UPDATE SET code = excluded.code, name = excluded.name, expires_at = excluded.expires_at
            """,
            (phone, code, payload.get("name"), expires_at),
        )
    return {"phone": phone, "expiresInSeconds": 600, "devOtp": code}


def verify_otp(payload: dict[str, Any]) -> dict[str, Any]:
    phone = str(payload.get("phone", "")).strip()
    code = str(payload.get("otp", "")).strip()
    with connect() as conn:
        otp = conn.execute("SELECT * FROM otp_codes WHERE phone = ?", (phone,)).fetchone()
        if otp is None or otp["code"] != code:
            raise ValueError("Invalid OTP")

        user = conn.execute("SELECT * FROM users WHERE phone = ?", (phone,)).fetchone()
        if user is None:
            name = otp["name"] or "HighwayDrive User"
            cursor = conn.execute(
                "INSERT INTO users (name, phone, role) VALUES (?, ?, 'passenger')",
                (name, phone),
            )
            user = conn.execute("SELECT * FROM users WHERE id = ?", (cursor.lastrowid,)).fetchone()

        conn.execute("DELETE FROM otp_codes WHERE phone = ?", (phone,))

    token = secrets.token_urlsafe(24)
    return {"token": token, "user": format_user(user)}


def format_user(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": str(row["id"]),
        "name": row["name"],
        "email": row["email"],
        "phone": row["phone"],
        "role": row["role"],
        "status": row["status"],
        "totalBookings": row["total_bookings"],
    }


def create_driver_ride(payload: dict[str, Any]) -> dict[str, Any]:
    required = [
        "driverId",
        "from",
        "to",
        "date",
        "departureTime",
        "arrivalTime",
        "pickupPoint",
        "dropPoint",
        "pricePerSeat",
        "availableSeats",
        "carType",
    ]
    missing = [field for field in required if not payload.get(field)]
    if missing:
        raise ValueError(f"Missing required field(s): {', '.join(missing)}")

    driver_id = int(payload["driverId"])
    seats = int(payload["availableSeats"])
    price = int(payload["pricePerSeat"])
    amenities = ",".join(payload.get("amenities", []))
    with connect() as conn:
        driver = conn.execute("SELECT * FROM drivers WHERE id = ?", (driver_id,)).fetchone()
        if driver is None:
            raise LookupError("Driver not found")
        cursor = conn.execute(
            """
            INSERT INTO rides (
                driver_id, from_city, to_city, ride_date, departure_time, arrival_time,
                duration, pickup_point, drop_point, price_per_seat, available_seats,
                total_seats, amenities, notes, status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
            """,
            (
                driver_id,
                payload["from"],
                payload["to"],
                payload["date"],
                payload["departureTime"],
                payload["arrivalTime"],
                payload.get("duration", "TBD"),
                payload["pickupPoint"],
                payload["dropPoint"],
                price,
                seats,
                seats,
                amenities,
                payload.get("notes"),
            ),
        )
    ride = get_ride(cursor.lastrowid)
    if ride is None:
        raise LookupError("Ride was not created")
    return ride


def driver_dashboard(driver_id: int = 1) -> dict[str, Any]:
    with connect() as conn:
        stats = conn.execute(
            """
            SELECT
                COALESCE(SUM(b.amount), 0) AS total_earnings,
                d.total_trips AS completed_trips,
                d.rating AS avg_rating,
                COUNT(DISTINCT CASE WHEN r.status = 'active' THEN r.id END) AS upcoming_trips
            FROM drivers d
            LEFT JOIN rides r ON r.driver_id = d.id
            LEFT JOIN bookings b ON b.ride_id = r.id AND b.status = 'confirmed'
            WHERE d.id = ?
            GROUP BY d.id
            """,
            (driver_id,),
        ).fetchone()
        trips = conn.execute(
            """
            SELECT r.*, COALESCE(SUM(b.seats), 0) AS booked_seats, COALESCE(SUM(b.amount), 0) AS earnings
            FROM rides r
            LEFT JOIN bookings b ON b.ride_id = r.id AND b.status = 'confirmed'
            WHERE r.driver_id = ?
            GROUP BY r.id
            ORDER BY r.ride_date ASC, r.departure_time ASC
            """,
            (driver_id,),
        ).fetchall()
    return {
        "stats": {
            "totalEarnings": stats["total_earnings"] if stats else 0,
            "completedTrips": stats["completed_trips"] if stats else 0,
            "upcomingTrips": stats["upcoming_trips"] if stats else 0,
            "avgRating": stats["avg_rating"] if stats else 0,
        },
        "upcomingTrips": [
            {
                "id": str(trip["id"]),
                "from": trip["from_city"],
                "to": trip["to_city"],
                "date": trip["ride_date"],
                "time": trip["departure_time"],
                "bookedSeats": trip["booked_seats"],
                "totalSeats": trip["total_seats"],
                "earnings": trip["earnings"],
                "status": trip["status"],
            }
            for trip in trips
        ],
        "bookingRequests": [],
    }


def admin_summary() -> dict[str, Any]:
    with connect() as conn:
        stats = conn.execute(
            """
            SELECT
                (SELECT COUNT(*) FROM users) AS total_users,
                (SELECT COUNT(*) FROM drivers WHERE status = 'verified') AS total_drivers,
                (SELECT COUNT(*) FROM rides WHERE status = 'active') AS active_trips,
                (SELECT COALESCE(SUM(amount + service_fee), 0) FROM bookings WHERE status = 'confirmed') AS revenue
            """
        ).fetchone()
        drivers = conn.execute(
            """
            SELECT d.id, u.name, u.email, u.phone, d.car_type, d.car_number, d.status
            FROM drivers d
            JOIN users u ON u.id = d.user_id
            ORDER BY d.verified ASC, d.id ASC
            """
        ).fetchall()
        users = conn.execute("SELECT * FROM users ORDER BY id ASC").fetchall()
    return {
        "stats": {
            "totalUsers": stats["total_users"],
            "totalDrivers": stats["total_drivers"],
            "activeTrips": stats["active_trips"],
            "revenue": stats["revenue"],
        },
        "drivers": [
            {
                "id": str(row["id"]),
                "name": row["name"],
                "email": row["email"],
                "phone": row["phone"],
                "carType": row["car_type"],
                "carNumber": row["car_number"],
                "status": row["status"],
            }
            for row in drivers
        ],
        "users": [format_user(row) for row in users],
    }


def update_driver_verification(driver_id: int, status: str) -> dict[str, Any]:
    if status not in {"verified", "rejected", "pending"}:
        raise ValueError("Status must be verified, rejected, or pending")
    with connect() as conn:
        cursor = conn.execute(
            "UPDATE drivers SET status = ?, verified = ? WHERE id = ?",
            (status, 1 if status == "verified" else 0, driver_id),
        )
        if cursor.rowcount == 0:
            raise LookupError("Driver not found")
        row = conn.execute(
            """
            SELECT d.id, u.name, u.email, u.phone, d.car_type, d.car_number, d.status
            FROM drivers d
            JOIN users u ON u.id = d.user_id
            WHERE d.id = ?
            """,
            (driver_id,),
        ).fetchone()
    return {
        "id": str(row["id"]),
        "name": row["name"],
        "email": row["email"],
        "phone": row["phone"],
        "carType": row["car_type"],
        "carNumber": row["car_number"],
        "status": row["status"],
    }
