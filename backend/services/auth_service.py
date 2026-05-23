import jwt
import time

SECRET = "secretkey"

def generate_token(user_id):
    payload = {
        "user_id": user_id,
        "exp": time.time() + 86400
    }
    return jwt.encode(payload, SECRET, algorithm="HS256")

def verify_token(token):
    return jwt.decode(token, SECRET, algorithms=["HS256"])