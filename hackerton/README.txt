To Run the Service and Notification run flow below steps:-

1. Required module install
pip install fastapi uvicorn pymysql python-dotenv


2. Start Notification Service Program
uvicorn notification_service:app --host 0.0.0.0 --port 8000 --reload


3. Start ranmod notification generator service
python send_random_notifs.py

4. Open the "notification.html" in broswer and you will see notification coming.