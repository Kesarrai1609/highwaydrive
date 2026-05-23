from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Any


BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "highwaydrive.sqlite3"


def dict_factory(cursor: sqlite3.Cursor, row: sqlite3.Row) -> dict[str, Any]:
    return {col[0]: row[index] for index, col in enumerate(cursor.description)}


def connect() -> sqlite3.Connection:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db() -> None:
    with connect() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT,
                phone TEXT NOT NULL UNIQUE,
                role TEXT NOT NULL DEFAULT 'passenger',
                status TEXT NOT NULL DEFAULT 'active',
                total_bookings INTEGER NOT NULL DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS drivers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL REFERENCES users(id),
                rating REAL NOT NULL DEFAULT 0,
                total_trips INTEGER NOT NULL DEFAULT 0,
                verified INTEGER NOT NULL DEFAULT 0,
                car_type TEXT NOT NULL,
                car_number TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'pending'
            );

            CREATE TABLE IF NOT EXISTS rides (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                driver_id INTEGER NOT NULL REFERENCES drivers(id),
                from_city TEXT NOT NULL,
                to_city TEXT NOT NULL,
                ride_date TEXT NOT NULL,
                departure_time TEXT NOT NULL,
                arrival_time TEXT NOT NULL,
                duration TEXT NOT NULL,
                pickup_point TEXT NOT NULL,
                drop_point TEXT NOT NULL,
                price_per_seat INTEGER NOT NULL,
                available_seats INTEGER NOT NULL,
                total_seats INTEGER NOT NULL,
                amenities TEXT NOT NULL DEFAULT '',
                notes TEXT,
                status TEXT NOT NULL DEFAULT 'active'
            );

            CREATE TABLE IF NOT EXISTS bookings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ride_id INTEGER NOT NULL REFERENCES rides(id),
                passenger_name TEXT NOT NULL,
                passenger_email TEXT,
                passenger_phone TEXT NOT NULL,
                seats INTEGER NOT NULL,
                luggage TEXT,
                special_requests TEXT,
                payment_method TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'confirmed',
                amount INTEGER NOT NULL,
                service_fee INTEGER NOT NULL DEFAULT 50,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS reviews (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                ride_id INTEGER NOT NULL REFERENCES rides(id),
                reviewer_name TEXT NOT NULL,
                rating INTEGER NOT NULL,
                comment TEXT NOT NULL,
                review_date TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS otp_codes (
                phone TEXT PRIMARY KEY,
                code TEXT NOT NULL,
                name TEXT,
                expires_at TEXT NOT NULL
            );
            """
        )
        seed(conn)


def seed(conn: sqlite3.Connection) -> None:
    existing = conn.execute("SELECT COUNT(*) AS count FROM rides").fetchone()
    if existing["count"]:
        return

    users = [
        ("Rajesh Kumar", "rajesh@example.com", "9876543210", "driver", "active", 0),
        ("Amit Sharma", "amit@example.com", "9876543211", "driver", "active", 0),
        ("Priya Patel", "priya@example.com", "9876543214", "driver", "active", 0),
        ("Suresh Reddy", "suresh@example.com", "9876543215", "driver", "active", 0),
        ("Amit Kumar", "amit.kumar@example.com", "9876543212", "passenger", "active", 5),
        ("Sneha Reddy", "sneha@example.com", "9876543213", "passenger", "active", 3),
    ]
    conn.executemany(
        "INSERT INTO users (name, email, phone, role, status, total_bookings) VALUES (?, ?, ?, ?, ?, ?)",
        users,
    )

    drivers = [
        (1, 4.8, 127, 1, "Toyota Innova", "MH 02 AB 1234", "verified"),
        (2, 4.9, 89, 1, "Honda City", "DL 05 CD 5678", "verified"),
        (3, 4.7, 64, 0, "Maruti Ertiga", "KA 03 EF 9012", "pending"),
        (4, 4.6, 53, 1, "Hyundai Creta", "TS 09 GH 3456", "verified"),
    ]
    conn.executemany(
        """
        INSERT INTO drivers (user_id, rating, total_trips, verified, car_type, car_number, status)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        drivers,
    )

    rides = [
        (1, "Mumbai", "Pune", "2026-05-05", "08:00 AM", "11:30 AM", "3h 30m", "Dadar Station, Mumbai", "Shivaji Nagar, Pune", 450, 3, 4, "AC,Music,Luggage Space", "Direct expressway route", "active"),
        (2, "Mumbai", "Pune", "2026-05-05", "10:30 AM", "02:00 PM", "3h 30m", "Bandra East, Mumbai", "Koregaon Park, Pune", 600, 2, 4, "AC,WiFi", "", "active"),
        (3, "Mumbai", "Pune", "2026-05-05", "02:00 PM", "05:45 PM", "3h 45m", "Andheri, Mumbai", "Hadapsar, Pune", 350, 4, 4, "Music,Luggage Space", "", "active"),
        (4, "Mumbai", "Pune", "2026-05-05", "04:30 PM", "08:00 PM", "3h 30m", "Thane, Mumbai", "Baner, Pune", 500, 2, 4, "AC", "", "active"),
        (2, "Delhi", "Jaipur", "2026-05-05", "10:30 AM", "03:00 PM", "4h 30m", "Karol Bagh, Delhi", "MI Road, Jaipur", 600, 2, 4, "AC,Music", "", "active"),
        (3, "Bangalore", "Chennai", "2026-05-06", "02:00 PM", "08:00 PM", "6h", "Indiranagar, Bangalore", "T Nagar, Chennai", 350, 4, 4, "AC,Luggage Space", "", "active"),
    ]
    conn.executemany(
        """
        INSERT INTO rides (
            driver_id, from_city, to_city, ride_date, departure_time, arrival_time,
            duration, pickup_point, drop_point, price_per_seat, available_seats,
            total_seats, amenities, notes, status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        rides,
    )

    reviews = [
        (1, "Priya S.", 5, "Excellent ride! Very punctual and safe driver.", "2 days ago"),
        (1, "Arun M.", 4, "Good experience. Car was clean and comfortable.", "1 week ago"),
    ]
    conn.executemany(
        "INSERT INTO reviews (ride_id, reviewer_name, rating, comment, review_date) VALUES (?, ?, ?, ?, ?)",
        reviews,
    )
