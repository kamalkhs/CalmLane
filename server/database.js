import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class DatabaseManager {
  constructor() {
    this.db = new Database(join(__dirname, '../calmlane.db'));
    this.initialize();
  }

  initialize() {
    // Users table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Metrics table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS metrics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        stress INTEGER NOT NULL,
        fatigue INTEGER NOT NULL,
        sleep INTEGER NOT NULL,
        mood TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Sessions table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        metrics_id INTEGER,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (metrics_id) REFERENCES metrics(id)
      )
    `);

    // Indexes
    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_metrics_user_id ON metrics(user_id);
      CREATE INDEX IF NOT EXISTS idx_metrics_timestamp ON metrics(timestamp);
      CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);

      CREATE TABLE IF NOT EXISTS personas (
        user_key TEXT PRIMARY KEY,
        summary TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Database initialized successfully');
  }

  createUser(email, passwordHash, name) {
    const stmt = this.db.prepare('INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)');
    return stmt.run(email, passwordHash, name);
  }

  getUserByEmail(email) {
    const stmt = this.db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email);
  }

  getUserById(id) {
    const stmt = this.db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?');
    return stmt.get(id);
  }

  saveMetrics(userId, metrics) {
    const stmt = this.db.prepare(`
      INSERT INTO metrics (user_id, stress, fatigue, sleep, mood)
      VALUES (?, ?, ?, ?, ?)
    `);
    return stmt.run(userId, metrics.stress, metrics.fatigue, metrics.sleep, metrics.mood);
  }

  getMetricsHistory(userId, limit = 30) {
    const stmt = this.db.prepare(`
      SELECT * FROM metrics
      WHERE user_id = ?
      ORDER BY timestamp DESC
      LIMIT ?
    `);
    return stmt.all(userId, limit);
  }

  getLatestMetrics(userId) {
    const stmt = this.db.prepare(`
      SELECT * FROM metrics
      WHERE user_id = ?
      ORDER BY timestamp DESC
      LIMIT 1
    `);
    return stmt.get(userId);
  }

  createSession(userId, metricsId) {
    const stmt = this.db.prepare('INSERT INTO sessions (user_id, metrics_id) VALUES (?, ?)');
    return stmt.run(userId, metricsId);
  }

  getSessionHistory(userId, limit = 10) {
    const stmt = this.db.prepare(`
      SELECT s.*, m.stress, m.fatigue, m.sleep, m.mood
      FROM sessions s
      LEFT JOIN metrics m ON s.metrics_id = m.id
      WHERE s.user_id = ?
      ORDER BY s.timestamp DESC
      LIMIT ?
    `);
    return stmt.all(userId, limit);
  }

  getMetricsSummary(userId) {
    const summaryStmt = this.db.prepare(`
      SELECT
        COUNT(*) as total,
        AVG(stress) as avg_stress,
        AVG(fatigue) as avg_fatigue,
        AVG(sleep) as avg_sleep,
        MAX(timestamp) as last_timestamp
      FROM metrics
      WHERE user_id = ?
    `);
    return summaryStmt.get(userId) || {
      total: 0,
      avg_stress: null,
      avg_fatigue: null,
      avg_sleep: null,
      last_timestamp: null
    };
  }

  getPersona(userKey) {
    const stmt = this.db.prepare('SELECT summary, updated_at FROM personas WHERE user_key = ?');
    return stmt.get(userKey) || null;
  }

  upsertPersona(userKey, summary) {
    const stmt = this.db.prepare(`
      INSERT INTO personas (user_key, summary, updated_at)
      VALUES (?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(user_key) DO UPDATE SET summary = excluded.summary, updated_at = excluded.updated_at
    `);
    return stmt.run(userKey, summary);
  }

  close() {
    this.db.close();
  }
}

export default new DatabaseManager();
