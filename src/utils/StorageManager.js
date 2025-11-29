// IndexedDB wrapper for offline-first data persistence
class StorageManager {
    constructor() {
        this.dbName = 'CalmLaneDB';
        this.version = 1;
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                // Metrics store
                if (!db.objectStoreNames.contains('metrics')) {
                    const metricsStore = db.createObjectStore('metrics', { keyPath: 'id', autoIncrement: true });
                    metricsStore.createIndex('timestamp', 'timestamp', { unique: false });
                    metricsStore.createIndex('synced', 'synced', { unique: false });
                }

                // Sync queue store (for offline operations)
                if (!db.objectStoreNames.contains('syncQueue')) {
                    const syncStore = db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
                    syncStore.createIndex('timestamp', 'timestamp', { unique: false });
                }

                // User profile store
                if (!db.objectStoreNames.contains('profile')) {
                    db.createObjectStore('profile', { keyPath: 'id' });
                }
            };
        });
    }

    // Save metrics locally
    async saveMetrics(metrics) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['metrics'], 'readwrite');
            const store = transaction.objectStore('metrics');

            const data = {
                ...metrics,
                timestamp: new Date().toISOString(),
                synced: false
            };

            const request = store.add(data);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get metrics history
    async getMetricsHistory(limit = 30) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['metrics'], 'readonly');
            const store = transaction.objectStore('metrics');
            const index = store.index('timestamp');

            const request = index.openCursor(null, 'prev');
            const results = [];

            request.onsuccess = (event) => {
                const cursor = event.target.result;
                if (cursor && results.length < limit) {
                    results.push(cursor.value);
                    cursor.continue();
                } else {
                    resolve(results);
                }
            };

            request.onerror = () => reject(request.error);
        });
    }

    // Get latest metrics
    async getLatestMetrics() {
        const history = await this.getMetricsHistory(1);
        return history[0] || null;
    }

    // Add to sync queue (when offline)
    async addToSyncQueue(operation) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['syncQueue'], 'readwrite');
            const store = transaction.objectStore('syncQueue');

            const data = {
                ...operation,
                timestamp: new Date().toISOString()
            };

            const request = store.add(data);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Get sync queue
    async getSyncQueue() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['syncQueue'], 'readonly');
            const store = transaction.objectStore('syncQueue');
            const request = store.getAll();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Clear sync queue item
    async clearSyncQueueItem(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['syncQueue'], 'readwrite');
            const store = transaction.objectStore('syncQueue');
            const request = store.delete(id);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Mark metrics as synced
    async markAsSynced(id) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['metrics'], 'readwrite');
            const store = transaction.objectStore('metrics');
            const request = store.get(id);

            request.onsuccess = () => {
                const data = request.result;
                if (data) {
                    data.synced = true;
                    const updateRequest = store.put(data);
                    updateRequest.onsuccess = () => resolve();
                    updateRequest.onerror = () => reject(updateRequest.error);
                } else {
                    resolve();
                }
            };

            request.onerror = () => reject(request.error);
        });
    }

    // Save user profile
    async saveProfile(profile) {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['profile'], 'readwrite');
            const store = transaction.objectStore('profile');

            const data = { id: 1, ...profile };
            const request = store.put(data);

            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    // Get user profile
    async getProfile() {
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['profile'], 'readonly');
            const store = transaction.objectStore('profile');
            const request = store.get(1);

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

export const storageManager = new StorageManager();
