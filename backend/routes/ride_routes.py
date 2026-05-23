import json
from services.ride_service import create_driver_ride, get_all_rides

def handle_rides(handler, method):
    if method == "GET":
        rides = get_all_rides()
        handler.send_json({"rides": rides})

    elif method == "POST":
        length = int(handler.headers.get("Content-Length", 0))
        data = json.loads(handler.rfile.read(length))

        result = create_driver_ride(data)
        handler.send_json(result)