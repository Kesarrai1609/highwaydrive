# auth.py

import jwt   # 👈 here

def generate_token(user_id):
    token = jwt.encode({"user_id": user_id}, "SECRET_KEY", algorithm="HS256")
    return token