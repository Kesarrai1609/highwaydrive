from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse
import json

from routes.ride_routes import handle_rides
from routes.booking_routes import handle_bookings
from routes.auth_routes import handle_auth
from routes.driver_routes import handle_driver

class ApiHandler(BaseHTTPRequestHandler):

    def do_GET(self):
        path = urlparse(self.path).path

        if path.startswith("/api/rides"):
            handle_rides(self, "GET")
        elif path.startswith("/api/bookings"):
            handle_bookings(self, "GET")
        elif path.startswith("/api/driver"):
            handle_driver(self, "GET")
        else:
            self.send_error(404, "Not Found")

    def do_POST(self):
        path = urlparse(self.path).path

        if path.startswith("/api/auth"):
            handle_auth(self, "POST")
        elif path.startswith("/api/bookings"):
            handle_bookings(self, "POST")
        elif path.startswith("/api/driver"):
            handle_driver(self, "POST")
        else:
            self.send_error(404, "Not Found")

    def send_json(self, data, status=200):
        response = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()
        self.wfile.write(response)