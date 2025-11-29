import asyncio
import json
import logging
import sqlite3
from typing import Dict, Set
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
from concurrent.futures import ThreadPoolExecutor

DB_PATH = "notifications.db"
POLL_INTERVAL = 3.0  # seconds

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("notifier")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# user_id -> websockets
active_connections: Dict[str, Set[WebSocket]] = {}
active_connections_lock = asyncio.Lock()

executor = ThreadPoolExecutor(max_workers=4)

def run_sql_file(filename):
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    with open(filename, "r") as f:
        sql_script = f.read()
        cur.executescript(sql_script)

    conn.commit()
    conn.close()
    print("==> Tables Created !!!")

run_sql_file("schema.sql")

def make_db_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def fetch_unsent_notifications():
    """
    - Fetch notifications with is_sent = 0
    - Mark them as sent
    - Return them
    """
    conn = make_db_conn()
    conn.isolation_level = None  # manual transaction
    try:
        cur = conn.cursor()
        cur.execute("BEGIN IMMEDIATE")  # lock rows for update

        cur.execute(
            "SELECT id, user_id, message, metadata FROM re_fill_notification WHERE is_sent = 0"
        )
        rows = cur.fetchall()

        if not rows:
            cur.execute("COMMIT")
            return []

        ids = [r["id"] for r in rows]

        cur.execute(
            f"UPDATE re_fill_notification "
            f"SET is_sent = 1, sent_at = CURRENT_TIMESTAMP "
            f"WHERE id IN ({','.join('?' for _ in ids)})",
            ids,
        )

        cur.execute("COMMIT")
        return [dict(row) for row in rows]

    except Exception as e:
        conn.rollback()
        raise e

    finally:
        conn.close()


async def poller():
    """
    Background poller that reads from SQLite every few seconds.
    """
    logger.info("SQLite poller started.")
    loop = asyncio.get_event_loop()

    while True:
        try:
            rows = await loop.run_in_executor(executor, fetch_unsent_notifications)

            if rows:
                logger.info(f"Fetched {len(rows)} notifications")

                async with active_connections_lock:
                    for r in rows:
                        user_id = str(r["user_id"])
                        payload = {
                            "id": r["id"],
                            "user_id": user_id,
                            "message": r["message"],
                            "metadata": json.loads(r["metadata"]) if r["metadata"] else None,
                        }

                        conns = active_connections.get(user_id, set()).copy()
                        text = json.dumps({"type": "notification", "payload": payload})

                        for ws in conns:
                            try:
                                await ws.send_text(text)
                            except:
                                logger.exception("Failed to send WS to user %s", user_id)

            await asyncio.sleep(POLL_INTERVAL)

        except Exception:
            logger.exception("Poller error")
            await asyncio.sleep(POLL_INTERVAL)


@app.on_event("startup")
async def startup_event():
    asyncio.create_task(poller())


@app.websocket("/ws/")
async def websocket_endpoint(websocket: WebSocket, user_id: str = Query(...)):
    await websocket.accept()

    async with active_connections_lock:
        active_connections.setdefault(user_id, set()).add(websocket)

    logger.info(f"WS connected: {user_id}")

    try:
        while True:
            msg = await websocket.receive_text()
            if msg == "ping":
                await websocket.send_text("pong")

    except WebSocketDisconnect:
        logger.info(f"WS disconnected: {user_id}")

    finally:
        async with active_connections_lock:
            conns = active_connections.get(user_id, set())
            if websocket in conns:
                conns.remove(websocket)
            if not conns:
                active_connections.pop(user_id, None)


@app.get("/health")
async def health():
    return {"status": "ok"}
