from database.connection import get_db

def create_ride(data):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO rides (driver_id, source, destination, seats) VALUES (?, ?, ?, ?)",
        (data["driver_id"], data["source"], data["destination"], data["seats"])
    )

    conn.commit()
    conn.close()

    return {"message": "Ride created"}
    

def list_rides():
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM rides")
    rides = cursor.fetchall()

    conn.close()

    return rides