from __future__ import annotations

import json
import os
import re
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any
from urllib.parse import parse_qs, urlparse

from .database import init_db
from .repository import (
    admin_summary,
    create_booking,
    create_driver_ride,
    driver_dashboard,
    get_booking,
    get_ride,
    list_rides,
    request_otp,
    update_driver_verification,
    verify_otp,
)


def parse_body(handler: BaseHTTPRequestHandler) -> dict[str, Any]:
    length = int(handler.headers.get("Content-Length", "0"))
    if length == 0:
        return {}
    raw_body = handler.rfile.read(length).decode("utf-8")
    if not raw_body:
        return {}
    return json.loads(raw_body)


def query_params(path: str) -> dict[str, str]:
    parsed = urlparse(path)
    return {key: values[-1] for key, values in parse_qs(parsed.query).items()}


class ApiHandler(BaseHTTPRequestHandler):
    server_version = "HighwayDriveApi/0.1"

    def do_OPTIONS(self) -> None:
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_cors_headers()
        self.end_headers()

    def do_GET(self) -> None:
        try:
            parsed = urlparse(self.path)
            path = parsed.path

            if path == "/health":
                self.send_json({"status": "ok", "service": "highwaydrive-backend"})
                return

            if path == "/api/rides":
                self.send_json({"rides": list_rides(query_params(self.path))})
                return

            ride_match = re.fullmatch(r"/api/rides/(\d+)", path)
            if ride_match:
                ride = get_ride(int(ride_match.group(1)))
                if ride is None:
                    self.send_error_json(HTTPStatus.NOT_FOUND, "Ride not found")
                    return
                self.send_json({"ride": ride})
                return

            booking_match = re.fullmatch(r"/api/bookings/(\d+)", path)
            if booking_match:
                booking = get_booking(int(booking_match.group(1)))
                if booking is None:
                    self.send_error_json(HTTPStatus.NOT_FOUND, "Booking not found")
                    return
                self.send_json({"booking": booking})
                return

            if path == "/api/driver/dashboard":
                params = query_params(self.path)
                driver_id = int(params.get("driverId", "1"))
                self.send_json(driver_dashboard(driver_id))
                return

            if path == "/api/admin/summary":
                self.send_json(admin_summary())
                return

            self.send_error_json(HTTPStatus.NOT_FOUND, "Endpoint not found")
        except Exception as exc:
            self.handle_exception(exc)

    def do_POST(self) -> None:
        try:
            path = urlparse(self.path).path
            payload = parse_body(self)

            if path == "/api/bookings":
                self.send_json({"booking": create_booking(payload)}, HTTPStatus.CREATED)
                return

            if path == "/api/auth/request-otp":
                self.send_json(request_otp(payload), HTTPStatus.CREATED)
                return

            if path == "/api/auth/verify-otp":
                self.send_json(verify_otp(payload))
                return

            if path == "/api/driver/rides":
                self.send_json({"ride": create_driver_ride(payload)}, HTTPStatus.CREATED)
                return

            self.send_error_json(HTTPStatus.NOT_FOUND, "Endpoint not found")
        except Exception as exc:
            self.handle_exception(exc)

    def do_PATCH(self) -> None:
        try:
            path = urlparse(self.path).path
            payload = parse_body(self)

            match = re.fullmatch(r"/api/admin/drivers/(\d+)/verification", path)
            if match:
                status = payload.get("status", "")
                driver = update_driver_verification(int(match.group(1)), status)
                self.send_json({"driver": driver})
                return

            self.send_error_json(HTTPStatus.NOT_FOUND, "Endpoint not found")
        except Exception as exc:
            self.handle_exception(exc)

    def send_json(self, payload: dict[str, Any], status: HTTPStatus = HTTPStatus.OK) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def send_error_json(self, status: HTTPStatus, message: str) -> None:
        self.send_json({"error": message}, status)

    def send_cors_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", os.getenv("CORS_ORIGIN", "*"))
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def handle_exception(self, exc: Exception) -> None:
        if isinstance(exc, ValueError):
            self.send_error_json(HTTPStatus.BAD_REQUEST, str(exc))
        elif isinstance(exc, LookupError):
            self.send_error_json(HTTPStatus.NOT_FOUND, str(exc))
        elif isinstance(exc, json.JSONDecodeError):
            self.send_error_json(HTTPStatus.BAD_REQUEST, "Invalid JSON body")
        else:
            self.send_error_json(HTTPStatus.INTERNAL_SERVER_ERROR, "Internal server error")

    def log_message(self, format: str, *args: Any) -> None:
        return


def run() -> None:
    init_db()
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8000"))
    server = ThreadingHTTPServer((host, port), ApiHandler)
    print(f"HighwayDrive API listening on http://{host}:{port}")
    server.serve_forever()
