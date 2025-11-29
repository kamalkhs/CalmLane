/**
 * notification-bot.js
 *
 * Usage:
 *   const bot = new NotificationBot({
 *     wsUrl: "ws://localhost:8000/ws/",
 *     userId: "USER123",
 *     onMessage: (payload) => { console.log("in-page callback", payload) },
 *   });
 *   bot.start();
 *
 * Notes: for production, use secure wss:// and page served over https.
 */

class NotificationBot {
  constructor({ wsUrl, userId, onMessage = null, reconnectBase = 1000, reconnectMax = 30000 }) {
    this.wsUrl = wsUrl;
    this.userId = userId;
    this.onMessage = onMessage;
    this.ws = null;
    this._stopped = false;
    this.reconnectBase = reconnectBase;
    this.reconnectMax = reconnectMax;
    this._reconnectAttempts = 0;
    this._pingInterval = 25000; // send ping every 25s
    this._pingTimer = null;
  }

  async start() {
    this._stopped = false;
    const perm = await this._ensurePermission();
    if (perm !== "granted") {
      console.warn("Notification permission not granted; in-page callbacks still work.");
    }
    this._connect();
  }

  stop() {
    this._stopped = true;
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    if (this._pingTimer) {
      clearInterval(this._pingTimer);
      this._pingTimer = null;
    }
  }

  _buildUrl() {
    const u = new URL(this.wsUrl, window.location.href);
    u.searchParams.set("user_id", this.userId);
    return u.toString();
  }

  _connect() {
    if (this._stopped) return;
    const url = this._buildUrl();
    try {
      this.ws = new WebSocket(url);
    } catch (err) {
      console.error("WebSocket error", err);
      this._scheduleReconnect();
      return;
    }

    this.ws.onopen = () => {
      console.info("NotificationBot WS open");
      this._reconnectAttempts = 0;
      // ping loop
      if (this._pingTimer) clearInterval(this._pingTimer);
      this._pingTimer = setInterval(() => {
        try {
          this.ws.send(JSON.stringify({ type: "ping", ts: Date.now() }));
        } catch (e) {}
      }, this._pingInterval);
    };

    this.ws.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === "notification" && data.payload) {
          this._handleNotification(data.payload);
        } else if (data.type === "pong") {
          // ignore
        } else {
          // unknown
        }
      } catch (e) {
        console.warn("Malformed ws message", e);
      }
    };

    this.ws.onerror = (err) => {
      console.error("WS error", err);
    };

    this.ws.onclose = (ev) => {
      console.warn("WS closed", ev.reason || ev.code);
      if (this._pingTimer) { clearInterval(this._pingTimer); this._pingTimer = null; }
      this._scheduleReconnect();
    };
  }

  _scheduleReconnect() {
    if (this._stopped) return;
    this._reconnectAttempts++;
    const backoff = Math.min(this.reconnectBase * Math.pow(1.5, this._reconnectAttempts), this.reconnectMax);
    console.info(`Reconnecting in ${Math.round(backoff)} ms`);
    setTimeout(() => this._connect(), backoff);
  }

  _handleNotification(payload) {
    // payload: { id, user_id, message, metadata }
    // First, call in-page callback
    try {
      if (typeof this.onMessage === "function") {
        this.onMessage(payload);
      }
    } catch (e) {
      console.error("onMessage callback failed", e);
    }

    // Then, show system/browser notification if permitted
    if (Notification.permission === "granted") {
      const title = payload.metadata?.title || "Notification";
      const options = {
        body: payload.message,
        data: payload.metadata || {},
        tag: `notif-${payload.id}`,
        renotify: false
      };
      try {
        const n = new Notification(title, options);
        n.onclick = (ev) => {
          // bring window to front
          window.focus();
          // optional: if metadata has url, navigate user to it
          if (options.data && options.data.url) {
            window.location.href = options.data.url;
          }
        };
      } catch (e) {
        console.warn("Notification API failed", e);
      }
    } else {
      // Optionally show in-page fallback (toast). Here we log.
      console.info("Notification (in-page):", payload.message);
    }
  }

  async _ensurePermission() {
    if (Notification.permission === "granted") return "granted";
    if (Notification.permission === "denied") return "denied";
    try {
      const p = await Notification.requestPermission();
      return p;
    } catch (e) {
      console.warn("Notification.requestPermission failed", e);
      return Notification.permission;
    }
  }
}

// Export for module consumers or attach to window
if (typeof module !== "undefined" && module.exports) {
  module.exports = NotificationBot;
} else {
  window.NotificationBot = NotificationBot;
}
