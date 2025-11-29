import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { storageManager } from './utils/StorageManager'
import { faceManager } from './utils/FaceManager'

// Initialize IndexedDB
storageManager.init().then(() => {
  console.log('Storage initialized');
}).catch(err => {
  console.error('Storage init failed:', err);
});

// Preload and warm up face models so the first capture uses the real pipeline
faceManager.warmup().then(() => {
  console.log('Face models warmed up');
}).catch(err => {
  console.warn('Face model warmup failed:', err);
});

// Force-remove any existing service workers to avoid stale caches
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(reg => reg.unregister());
  }).catch(() => {
    // ignore
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
