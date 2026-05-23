import json
from services.booking_service import book_ride

def handle_bookings(handler, method):
    if method == "POST":
        length = int(handler.headers.get("Content-Length", 0))
        data = json.loads(handler.rfile.read(length))

        result = book_ride(data)
        handler.send_json(result)