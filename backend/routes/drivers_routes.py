import json
from services.ride_service import create_driver_ride

def handle_driver(handler, method):
    if method == "POST":
        length = int(handler.headers.get("Content-Length", 0))
        data = json.loads(handler.rfile.read(length))

        result = create_driver_ride(data)
        handler.send_json(result)