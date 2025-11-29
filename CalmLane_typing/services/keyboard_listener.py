from pynput import keyboard

class KeyboardListener:
    def __init__(self, analytics):
        self.analytics = analytics

    def start(self):
        with keyboard.Listener(
                on_press=self.on_press,
                on_release=self.on_release) as listener:
            listener.join()

    def on_press(self, key):
        try:
            k = key.char
        except AttributeError:
            k = key.name

        self.analytics.process_key_event(k, "press")

    def on_release(self, key):
        try:
            k = key.char
        except AttributeError:
            k = key.name

        self.analytics.process_key_event(k, "release")
