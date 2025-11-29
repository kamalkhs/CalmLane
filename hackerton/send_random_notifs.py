import sqlite3
import json
import random
import time

DB_PATH = "notifications.db"

USERS = ["Ajay_D", "Dilip_S", "Ragiv_M"]

NOTIFICATION_MSG = [
"Gmail: ITC accounting issue",
"Slack: update on resoucre allocation",
"Gmail: Urgent expense app is running slow",
"Gmail: Bug report for TKIL QC testing",
"Slack: Teams meet for Gold Star change Request",
"Gmail: Issue With Model Loading on L40S - Requesting Support || SR202511280501197",
"Gmail: NSE P2P WAR deployment request for UAT",
"Gmail: MS Teams and Expense Application Integration",
"Gmail: CSB P2P | Integration Monitoring",
"Gmail: Akasha P2P Production: Accounting Service - Transaction entries generation Exception"
]

def send_random():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()

    user = random.choice(USERS)
    message = random.choice(NOTIFICATION_MSG)
    metadata = {"title": "Alert", "level": "info"}

    cur.execute(
        "INSERT INTO re_fill_notification (user_id, message, metadata, is_sent) "
        "VALUES (?, ?, ?, 0)",
        (user, message, json.dumps(metadata)),
    )

    conn.commit()
    conn.close()

    print("Inserted for:", user)


if __name__ == "__main__":
    while True:
        send_random()
        time.sleep(random.uniform(5, 15))
