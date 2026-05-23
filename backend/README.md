# HighwayDrive Backend

Small Python backend for the HighwayDrive ride-sharing app.

It uses only the Python standard library:

- `http.server` for the API server
- `sqlite3` for local persistence
- `json` for request and response bodies

## Run

```powershell
cd D:\Desktop\highwaydrive\backend
py -3 run.py
```

The API starts on `http://127.0.0.1:8000` by default.

To use a different port:

```powershell
$env:PORT = "8010"
py -3 run.py
```

## Endpoints

- `GET /health`
- `GET /api/rides?from=Mumbai&to=Pune&date=2026-05-05`
- `GET /api/rides/{ride_id}`
- `POST /api/bookings`
- `GET /api/bookings/{booking_id}`
- `POST /api/auth/request-otp`
- `POST /api/auth/verify-otp`
- `POST /api/driver/rides`
- `GET /api/driver/dashboard`
- `GET /api/admin/summary`
- `PATCH /api/admin/drivers/{driver_id}/verification`

The first run creates `data/highwaydrive.sqlite3` and seeds demo rides, users, drivers, and reviews.
