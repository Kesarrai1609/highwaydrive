import json
from services.auth_service import generate_token

def handle_auth(handler, method):
    if method == "POST":
        length = int(handler.headers.get("Content-Length", 0))
        data = json.loads(handler.rfile.read(length))

        user_id = 1  # mock
        token = generate_token(user_id)

        handler.send_json({"token": token})