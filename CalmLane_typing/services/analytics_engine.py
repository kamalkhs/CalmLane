import time
import threading
from services.feature_extractor import FeatureExtractor

WINDOW_SECONDS = 30  # sliding window duration

class AnalyticsEngine:
    def __init__(self):
        self.events = []                # raw event buffer
        self.last_feature_time = time.time()
        self.lock = threading.Lock()    # thread safety for buffer

        # Keyboard state
        self.last_key_time = None
        self.key_backspace_count = 0
        self.key_enter_count = 0

        # Mouse state
        self.pointer_last_position = None
        self.pointer_last_move_time = None

        # Start background feature extraction
        threading.Thread(target=self.feature_loop, daemon=True).start()

    # ------------------------------------------------------
    # RAW EVENT LOGGING
    # ------------------------------------------------------
    def _write_raw_log(self, log):
        with open("data/events.log", "a") as f:
            f.write(str(log) + "\n")

    # ------------------------------------------------------
    # FEATURE VECTOR LOGGING
    # ------------------------------------------------------
    def _write_feature_vector(self, features):
        with open("data/features.log", "a") as f:
            f.write(str(features) + "\n")

    # ------------------------------------------------------
    # KEYBOARD EVENTS
    # ------------------------------------------------------
    def process_key_event(self, key, event_type):
        now = time.time()

        # Calculate time since last key
        gap = None
        if self.last_key_time:
            gap = (now - self.last_key_time) * 1000  # ms

        self.last_key_time = now

        # Update counts
        if key == 'backspace':
            self.key_backspace_count += 1

        if key == 'enter':
            self.key_enter_count += 1

        log = {
            "event": "keyboard",
            "key": key,
            "type": event_type,
            "gap_from_last_ms": gap,
            "timestamp": now
        }

        self._write_raw_log(log)

        # Add to buffer
        with self.lock:
            self.events.append(log)

    # ------------------------------------------------------
    # MOUSE EVENTS
    # ------------------------------------------------------
    def process_mouse_click(self, x, y, button):
        log = {
            "event": "mouse_click",
            "button": str(button),
            "position": (x, y),
            "timestamp": time.time()
        }

        self._write_raw_log(log)
        
        with self.lock:
            self.events.append(log)

    def process_mouse_move(self, x, y):
        now = time.time()

        movement = None
        idle = None

        if self.pointer_last_position:
            px, py = self.pointer_last_position
            movement = ((x - px) ** 2 + (y - py) ** 2) ** 0.5

        if self.pointer_last_move_time:
            idle = (now - self.pointer_last_move_time) * 1000

        self.pointer_last_position = (x, y)
        self.pointer_last_move_time = now

        log = {
            "event": "mouse_move",
            "position": (x, y),
            "movement_delta": movement,
            "idle_time_ms": idle,
            "timestamp": now
        }

        self._write_raw_log(log)

        with self.lock:
            self.events.append(log)

    # ------------------------------------------------------
    # PERIODIC FEATURE EXTRACTION
    # ------------------------------------------------------
    def feature_loop(self):
        while True:
            time.sleep(5)  # check every 5 seconds

            now = time.time()
            if now - self.last_feature_time >= WINDOW_SECONDS:
                self.last_feature_time = now
                self.extract_window_features()

    # ------------------------------------------------------
    # EXTRACT + LOG FEATURE VECTOR
    # ------------------------------------------------------
    def extract_window_features(self):
        with self.lock:
            window_events = self.events.copy()
            self.events.clear()

        if len(window_events) < 5:
            return  # not enough data yet

        features = FeatureExtractor.extract_features(window_events)

        if features:
            self._write_feature_vector(features)
            print("\n[FEATURE VECTOR GENERATED]")
            print(features)


# test message f
