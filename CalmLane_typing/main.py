import threading
from services.keyboard_listener import KeyboardListener
from services.mouse_listener import MouseListener
from services.analytics_engine import AnalyticsEngine

def main():
    analytics = AnalyticsEngine()

    keyboard_listener = KeyboardListener(analytics)
    mouse_listener = MouseListener(analytics)

    t1 = threading.Thread(target=keyboard_listener.start, daemon=True)
    t2 = threading.Thread(target=mouse_listener.start, daemon=True)

    t1.start()
    t2.start()

    print("CalmLane Behavior Engine running in background...\nPress Ctrl+C to exit.")

    try:
        while True:
            pass
    except KeyboardInterrupt:
        print("Shutting down CalmLane Behavior Engine.")

if __name__ == "__main__":
    main()
