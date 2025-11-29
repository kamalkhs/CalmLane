// API client for backend communication
class APIClient {
    constructor() {
        this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
        this.token = localStorage.getItem('auth_token');
    }

    setToken(token) {
        this.token = token;
        if (token) {
            localStorage.setItem('auth_token', token);
        } else {
            localStorage.removeItem('auth_token');
        }
    }

    async request(endpoint, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                ...options,
                headers
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Request failed');
            }

            return await response.json();
        } catch (error) {
            // If offline, throw specific error
            if (!navigator.onLine) {
                throw new Error('OFFLINE');
            }
            throw error;
        }
    }

    // Auth methods
    async register(email, password, name) {
        const data = await this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, name })
        });
        this.setToken(data.token);
        return data;
    }

    async login(email, password) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        this.setToken(data.token);
        return data;
    }

    async verify() {
        return this.request('/auth/verify');
    }

    logout() {
        this.setToken(null);
    }

    // Metrics methods
    async saveMetrics(metrics) {
        return this.request('/metrics/save', {
            method: 'POST',
            body: JSON.stringify(metrics)
        });
    }

    async getMetricsHistory(limit = 30) {
        return this.request(`/metrics/history?limit=${limit}`);
    }

    async getLatestMetrics() {
        return this.request('/metrics/latest');
    }

    // Health check
    async healthCheck() {
        return this.request('/health');
    }
}

export const apiClient = new APIClient();
