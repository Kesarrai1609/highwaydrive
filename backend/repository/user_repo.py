from database.connection import get_db

def create_user(phone, role):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO users (phone, role) VALUES (?, ?)",
        (phone, role)
    )

    conn.commit()
    conn.close()