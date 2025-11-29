# CalmLane

**Privacy-first, agentic cognitive load firewall for stress management.**

> An offline-first health-tech application that uses facial expression analysis to detect stress, fatigue, and sleep quality—with complete data privacy and local-first architecture.

## Features

### ✅ Phase 1 (MVP) - Implemented

- **Privacy-First Terminal**: Daily check-in ritual with explicit privacy disclaimers
- **Face Analysis**: Multi-frame facial expression analysis using face-api.js
- **Quality Validation**: Brightness, face size, and clarity checks
- **Stress Metrics**: Real-time calculation of stress, fatigue, and sleep scores
- **Offline-First**: Full functionality without internet (PWA-ready)
- **Data Persistence**: IndexedDB for local storage, SQLite backend for sync
- **Background Sync**: Automatic synchronization when online
- **Baseline Calibration**: Compare current state to morning baseline

### Backend Architecture

- **Express Server**: REST API with JWT authentication
- **SQLite Database**: Local-first data storage
- **Offline Sync**: Queue-based synchronization
- **Privacy**: Face images never stored, only derived metrics

### Frontend Architecture

- **React + Vite**: Fast, modern development
- **Service Worker**: Offline caching strategy
- **IndexedDB**: Client-side persistence
- **PWA**: Installable as desktop app

## Setup & Installation

### Prerequisites

- Node.js 18+ (for backend compatibility)
- Modern browser with camera access

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env` file in the root:

```bash
PORT=3001
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

### 3. Run Development Servers

**Frontend only** (offline mode):
```bash
npm run dev
```

**With backend** (full sync):
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
npm run server:dev
```

### 4. Access the App

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api

## Usage

1. **Login**: Use any employee ID (e.g., `EMP-001`) with any password
2. **Daily Check-in**: Click "Start Check-in" to begin
3. **Capture Ritual**: Follow the face guide overlay and click "Capture Ritual"
4. **Quality Feedback**: System validates brightness and face position
5. **Integrations**: (Optional) Connect work tools for notification management
6. **Dashboard**: View stress, fatigue, and sleep metrics
7. **Offline**: Works completely offline, syncs when online

## Architecture

### Data Flow

```
User → Face Capture → Quality Check → Multi-frame Analysis →
Metrics Calculation → IndexedDB (local) → Background Sync → SQLite (backend)
```

### Privacy Guarantees

- ✅ All face processing happens **client-side** (browser)
- ✅ No raw images sent to backend or stored
- ✅ Only numeric metrics are persisted
- ✅ Explicit user consent at every step
- ✅ "Privacy Shield: Active" indicator in UI

### Offline-First Strategy

1. **Primary Store**: IndexedDB (always available)
2. **Backup Store**: SQLite backend (synced when online)
3. **Conflict Resolution**: Last-write-wins with timestamp
4. **Queue**: Failed syncs are queued and retried

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Verify token

### Metrics
- `POST /api/metrics/save` - Save metrics
- `GET /api/metrics/history?limit=30` - Get history
- `GET /api/metrics/latest` - Get latest

## Development

### Project Structure

```
CalmLane/
├── server/
│   ├── server.js           # Express server
│   ├── database.js         # SQLite manager
│   └── routes/
│       ├── auth.js         # Auth endpoints
│       └── metrics.js      # Metrics endpoints
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Terminal.jsx    # Main flow
│   │   └── LiveFace.jsx    # Animated avatar
│   └── utils/
│       ├── FaceManager.js  # Face analysis
│       ├── StorageManager.js # IndexedDB
│       ├── SyncManager.js  # Offline sync
│       └── APIClient.js    # Backend API
└── public/
    ├── service-worker.js   # PWA offline support
    └── manifest.json       # PWA config
```

### Scripts

- `npm run dev` - Start frontend dev server
- `npm run build` - Build for production
- `npm run server:start` - Start backend (production)
- `npm run server:dev` - Start backend (dev with nodemon)

## Roadmap

### Phase 2: Agentic Layer
- [ ] Smart Notification Blocker
- [ ] Micro-break Advisor
- [ ] Stress trend charts

### Phase 3: Advanced Features
- [ ] MeetingSurgeon (async briefing packs)
- [ ] TeamMesh (peer quiet hours)
- [ ] DaySimulator (burnout prediction)

## Technologies

- **Frontend**: React, Vite, face-api.js
- **Backend**: Express, better-sqlite3, JWT
- **Offline**: Service Worker, IndexedDB
- **Privacy**: Client-side processing, no cloud ML

## License

MIT

---

**Built with privacy and mental health in mind.** 🧠
