from pynput import mouse

class MouseListener:
    def __init__(self, analytics):
        self.analytics = analytics

    def start(self):
        with mouse.Listener(
                on_click=self.on_click,
                on_move=self.on_move) as listener:
            listener.join()

    def on_click(self, x, y, button, pressed):
        if pressed:
            self.analytics.process_mouse_click(x, y, button)

    def on_move(self, x, y):
        self.analytics.process_mouse_move(x, y)
