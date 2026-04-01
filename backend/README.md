## Portfolio Backend

This backend stores portfolio visits in SQLite and can send a daily email summary.

### Run

```bash
pip install -r backend/requirements.txt
python backend/main.py
```

### Endpoints

- `GET /api/health`
- `POST /api/visits/track`
- `GET /api/visits/stats`
- `POST /api/visits/send-report`

### Daily Email

Set SMTP values from `.env.example` in your environment before running the backend.
The scheduler is configured for `9:00 PM Asia/Kolkata`.
