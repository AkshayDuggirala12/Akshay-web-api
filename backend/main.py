import os
import smtplib
import sqlite3
import uuid
from contextlib import closing
from datetime import datetime, timedelta, timezone
from email.message import EmailMessage

from apscheduler.schedulers.background import BackgroundScheduler
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "portfolio.db")
UTC = timezone.utc

load_dotenv(os.path.join(BASE_DIR, ".env"))


class VisitPayload(BaseModel):
    session_id: str
    page: str = "/"
    referrer: str | None = None
    user_agent: str | None = None


class ContactPayload(BaseModel):
    name: str
    email: str
    message: str


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    with closing(get_connection()) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS visits (
                id TEXT PRIMARY KEY,
                session_id TEXT NOT NULL,
                page TEXT NOT NULL,
                referrer TEXT,
                user_agent TEXT,
                visited_at TEXT NOT NULL
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        connection.commit()


def count_total_visits() -> int:
    with closing(get_connection()) as connection:
      row = connection.execute("SELECT COUNT(*) AS count FROM visits").fetchone()
      return int(row["count"]) if row else 0


def count_today_visits() -> int:
    today_start = datetime.now(UTC).replace(hour=0, minute=0, second=0, microsecond=0)
    with closing(get_connection()) as connection:
        row = connection.execute(
            "SELECT COUNT(*) AS count FROM visits WHERE visited_at >= ?",
            (today_start.isoformat(),),
        ).fetchone()
        return int(row["count"]) if row else 0


def count_unique_today_visitors() -> int:
    today_start = datetime.now(UTC).replace(hour=0, minute=0, second=0, microsecond=0)
    with closing(get_connection()) as connection:
        row = connection.execute(
            "SELECT COUNT(DISTINCT session_id) AS count FROM visits WHERE visited_at >= ?",
            (today_start.isoformat(),),
        ).fetchone()
        return int(row["count"]) if row else 0


def count_yesterday_visits() -> int:
    today_start = datetime.now(UTC).replace(hour=0, minute=0, second=0, microsecond=0)
    yesterday_start = today_start - timedelta(days=1)
    with closing(get_connection()) as connection:
        row = connection.execute(
            """
            SELECT COUNT(*) AS count
            FROM visits
            WHERE visited_at >= ? AND visited_at < ?
            """,
            (yesterday_start.isoformat(), today_start.isoformat()),
        ).fetchone()
        return int(row["count"]) if row else 0


def send_daily_report() -> None:
    host = os.getenv("SMTP_HOST")
    port = os.getenv("SMTP_PORT")
    username = os.getenv("SMTP_USERNAME")
    password = os.getenv("SMTP_PASSWORD")
    sender = os.getenv("REPORT_SENDER_EMAIL")
    recipient = os.getenv("REPORT_RECIPIENT_EMAIL", "2100031105cseh@gmail.com")

    if not all([host, port, username, password, sender, recipient]):
        print("Daily report skipped: SMTP settings are incomplete.")
        return

    yesterday_visits = count_yesterday_visits()
    today_unique = count_unique_today_visitors()
    total_visits = count_total_visits()

    message = EmailMessage()
    message["Subject"] = "Daily Portfolio Visit Report"
    message["From"] = sender
    message["To"] = recipient
    message.set_content(
        "\n".join(
            [
                "Portfolio traffic summary",
                f"Yesterday visits: {yesterday_visits}",
                f"Today's unique visitors so far: {today_unique}",
                f"Total visits: {total_visits}",
            ]
        )
    )

    with smtplib.SMTP(host, int(port)) as server:
        server.starttls()
        server.login(username, password)
        server.send_message(message)


def send_contact_notification(name: str, email: str, message_body: str) -> None:
    host = os.getenv("SMTP_HOST")
    port = os.getenv("SMTP_PORT")
    username = os.getenv("SMTP_USERNAME")
    password = os.getenv("SMTP_PASSWORD")
    sender = os.getenv("REPORT_SENDER_EMAIL")
    recipient = os.getenv("REPORT_RECIPIENT_EMAIL", "2100031105cseh@gmail.com")

    if not all([host, port, username, password, sender, recipient]):
        print("Contact notification skipped: SMTP settings are incomplete.")
        return

    message = EmailMessage()
    message["Subject"] = f"New portfolio message from {name}"
    message["From"] = sender
    message["To"] = recipient
    message.set_content(
        "\n".join(
            [
                f"Name: {name}",
                f"Email: {email}",
                "",
                "Message:",
                message_body,
            ]
        )
    )

    with smtplib.SMTP(host, int(port)) as server:
        server.starttls()
        server.login(username, password)
        server.send_message(message)


def create_scheduler() -> BackgroundScheduler:
    scheduler = BackgroundScheduler(timezone="Asia/Kolkata")
    scheduler.add_job(send_daily_report, "cron", hour=21, minute=0, id="daily-report")
    scheduler.start()
    return scheduler


init_db()
app = FastAPI(title="Akshay Portfolio Backend", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
scheduler = create_scheduler()


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/visits/track")
def track_visit(payload: VisitPayload, request: Request) -> dict[str, int]:
    now = datetime.now(UTC).isoformat()
    with closing(get_connection()) as connection:
        existing = connection.execute(
            """
            SELECT id FROM visits
            WHERE session_id = ? AND page = ? AND visited_at >= ?
            """,
            (
                payload.session_id,
                payload.page,
                (datetime.now(UTC) - timedelta(hours=12)).isoformat(),
            ),
        ).fetchone()

        if not existing:
            connection.execute(
                """
                INSERT INTO visits (id, session_id, page, referrer, user_agent, visited_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    str(uuid.uuid4()),
                    payload.session_id,
                    payload.page,
                    payload.referrer,
                    payload.user_agent or request.headers.get("user-agent"),
                    now,
                ),
            )
            connection.commit()

    return {
        "total_visits": count_total_visits(),
        "today_visits": count_today_visits(),
        "today_unique_visitors": count_unique_today_visitors(),
    }


@app.get("/api/visits/stats")
def get_visit_stats() -> dict[str, int]:
    return {
        "total_visits": count_total_visits(),
        "today_visits": count_today_visits(),
        "today_unique_visitors": count_unique_today_visitors(),
    }


@app.post("/api/visits/send-report")
def send_report_now() -> dict[str, str]:
    try:
        send_daily_report()
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc
    return {"status": "report processed"}


@app.post("/api/contact")
def create_contact_message(payload: ContactPayload) -> dict[str, str]:
    created_at = datetime.now(UTC).isoformat()
    with closing(get_connection()) as connection:
        connection.execute(
            """
            INSERT INTO contact_messages (id, name, email, message, created_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (str(uuid.uuid4()), payload.name, payload.email, payload.message, created_at),
        )
        connection.commit()

    try:
        send_contact_notification(payload.name, payload.email, payload.message)
    except Exception as exc:
        print(f"Contact email failed: {exc}")

    return {"status": "message received"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
