from database.connection import get_db

def create_booking(data):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO bookings (user_id, ride_id, status) VALUES (?, ?, ?)",
        (data["user_id"], data["ride_id"], "REQUESTED")
    )

    conn.commit()
    conn.close()

    return {"message": "Booking created"}