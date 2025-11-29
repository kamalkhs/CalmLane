import { storageManager } from './StorageManager';
import { apiClient } from './APIClient';

class SyncManager {
    constructor() {
        this.isOnline = navigator.onLine;
        this.isSyncing = false;
        this.listeners = [];

        // Listen for online/offline events
        window.addEventListener('online', () => this.handleOnline());
        window.addEventListener('offline', () => this.handleOffline());

        // Listen for Service Worker messages
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.addEventListener('message', (event) => {
                if (event.data.type === 'SYNC_START') {
                    this.sync();
                }
            });
        }
    }

    handleOnline() {
        this.isOnline = true;
        console.log('SyncManager: Online - starting sync');
        this.notifyListeners('online');
        this.sync();
    }

    handleOffline() {
        this.isOnline = false;
        console.log('SyncManager: Offline');
        this.notifyListeners('offline');
    }

    onStatusChange(callback) {
        this.listeners.push(callback);
    }

    notifyListeners(status) {
        this.listeners.forEach(callback => callback(status));
    }

    async saveMetrics(metrics) {
        // Always save locally first
        const localId = await storageManager.saveMetrics(metrics);

        // Try to sync to backend if online
        if (this.isOnline) {
            try {
                const response = await apiClient.saveMetrics(metrics);
                await storageManager.markAsSynced(localId);
                console.log('SyncManager: Metrics synced to backend');
                return { localId, serverId: response.id, synced: true };
            } catch (error) {
                if (error.message === 'OFFLINE') {
                    console.log('SyncManager: Offline, metrics queued for sync');
                    await storageManager.addToSyncQueue({
                        type: 'save_metrics',
                        data: metrics,
                        localId
                    });
                } else {
                    console.error('SyncManager: Failed to sync metrics:', error);
                }
                return { localId, synced: false };
            }
        } else {
            // Queue for later sync
            await storageManager.addToSyncQueue({
                type: 'save_metrics',
                data: metrics,
                localId
            });
            return { localId, synced: false };
        }
    }

    async sync() {
        if (this.isSyncing || !this.isOnline) {
            return;
        }

        this.isSyncing = true;
        this.notifyListeners('syncing');

        try {
            const queue = await storageManager.getSyncQueue();
            console.log(`SyncManager: Syncing ${queue.length} items`);

            for (const item of queue) {
                try {
                    if (item.type === 'save_metrics') {
                        await apiClient.saveMetrics(item.data);
                        await storageManager.markAsSynced(item.localId);
                        await storageManager.clearSyncQueueItem(item.id);
                        console.log('SyncManager: Synced item', item.id);
                    }
                } catch (error) {
                    console.error('SyncManager: Failed to sync item', item.id, error);
                    // Continue with other items
                }
            }

            this.notifyListeners('synced');
        } catch (error) {
            console.error('SyncManager: Sync failed:', error);
            this.notifyListeners('sync_error');
        } finally {
            this.isSyncing = false;
        }
    }

    async getMetricsHistory(limit = 30) {
        // Try to fetch from backend if online
        if (this.isOnline) {
            try {
                return await apiClient.getMetricsHistory(limit);
            } catch (error) {
                console.log('SyncManager: Failed to fetch from backend, using local data');
            }
        }

        // Fallback to local storage
        return await storageManager.getMetricsHistory(limit);
    }

    async getLatestMetrics() {
        // Always use local data (most up-to-date)
        return await storageManager.getLatestMetrics();
    }

    getStatus() {
        return {
            isOnline: this.isOnline,
            isSyncing: this.isSyncing
        };
    }
}

export const syncManager = new SyncManager();
