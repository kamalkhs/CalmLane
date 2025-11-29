import React, { useState } from 'react';
import { apiClient } from '../utils/APIClient';

const Login = ({ onSuccess }) => {
    const [employeeId, setEmployeeId] = useState('');
    const [password, setPassword] = useState('');
    const [mode, setMode] = useState('login'); // login | create
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!employeeId || !password) return;

        setIsLoading(true);
        setError('');

        try {
            const authEmail = `${employeeId}@calmlane.local`;
            let data;
            if (mode === 'create') {
                data = await apiClient.register(authEmail, password, employeeId);
            } else {
                data = await apiClient.login(authEmail, password);
            }
            if (data?.token) {
                apiClient.setToken(data.token);
            } else {
                apiClient.setToken('dev-local-token');
            }
            localStorage.setItem('calmlane_user', employeeId);
            onSuccess?.();
        } catch (err) {
            setError(err?.message || 'Authentication failed. Please retry.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex" style={{ position: 'relative', zIndex: 1 }}>
            <div
                style={{
                    width: '340px',
                    padding: '32px 28px',
                    borderRight: '1px solid var(--border)',
                    background: 'linear-gradient(180deg, rgba(10,16,28,0.95), rgba(10,16,28,0.82))',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px'
                }}
            >
                <div className="flex items-center gap-3">
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: 'linear-gradient(135deg, rgba(99,244,255,0.25), rgba(255,184,107,0.22))',
                        border: '1px solid rgba(255,255,255,0.1)',
                        display: 'grid',
                        placeItems: 'center'
                    }}>
                        <span style={{ fontSize: '20px' }}>🛰️</span>
                    </div>
                    <div>
                        <div className="elegant-title">CalmLane</div>
                        <h3 style={{ margin: 0, fontSize: '20px' }}>Resilience Control</h3>
                    </div>
                </div>

                <div style={{ padding: '12px 0' }}>
                    <h1 style={{ fontSize: '30px', lineHeight: 1.2, marginBottom: '10px' }}>
                        Mission-grade privacy. Human-grade wellbeing.
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                        Activate the cognitive firewall, run assessments locally, and sync only signals you approve.
                    </p>
                </div>

                <div className="glass-card" style={{ padding: '18px', display: 'grid', gap: '12px' }}>
                    {[
                        { label: 'Edge compute', value: 'Metal / WebGL', icon: '⚙️' },
                        { label: 'Data exfil', value: 'Zero raw frames', icon: '🛡️' },
                        { label: 'Sync state', value: 'Offline ready', icon: '📡' }
                    ].map(item => (
                        <div key={item.label} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="text-lg">{item.icon}</span>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{item.value}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{item.label}</div>
                                </div>
                            </div>
                            <span className="status-dot status-online"></span>
                        </div>
                    ))}
                </div>

                <div className="glass-card" style={{ padding: '16px', border: '1px dashed rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                    <div style={{ fontWeight: 700, marginBottom: '8px' }}>Compliance Envelope</div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '12px' }}>
                        Biometric signals are processed locally. Storage is encrypted at rest. Metrics are signed before sync.
                    </p>
                    <div className="flex items-center gap-3">
                        {['SOC2', 'GDPR', 'HIPAA-ready'].map(tag => (
                            <span key={tag} className="badge badge-neutral" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)' }}>{tag}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, padding: '48px 64px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '28px' }}>
                <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="elegant-title">Session Briefing</div>
                            <h2 style={{ marginTop: '4px' }}>Daily Cognitive Check-in</h2>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="status-dot status-online"></div>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Secure Channel Ready</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { title: 'Signal Quality', value: 'Auto-tuned', tone: 'var(--primary)' },
                            { title: 'Policy', value: 'Local only', tone: 'var(--accent)' },
                            { title: 'Latency', value: '< 120ms', tone: 'var(--info)' }
                        ].map(card => (
                            <div key={card.title} className="glass-card" style={{ padding: '14px' }}>
                                <div style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{card.title}</div>
                                <div style={{ fontWeight: 700, fontSize: '18px', marginTop: '6px', color: card.tone }}>{card.value}</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="glass-card" style={{ padding: '16px' }}>
                            <div style={{ fontWeight: 700, marginBottom: '8px' }}>Assessment Steps</div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', display: 'grid', gap: '8px', fontSize: '14px' }}>
                                <li>1. Verify device camera + lighting baseline</li>
                                <li>2. Capture multi-frame facial micro-signals</li>
                                <li>3. Compute stress / fatigue / sleep deltas locally</li>
                                <li>4. Sync signed metrics to your workspace (optional)</li>
                            </ul>
                        </div>
                        <div className="glass-card" style={{ padding: '16px' }}>
                            <div style={{ fontWeight: 700, marginBottom: '8px' }}>Ready Checks</div>
                            <div className="flex flex-col gap-3">
                                {[
                                    { label: 'Camera permission', status: 'Required' },
                                    { label: 'Network', status: 'Optional (for sync)' },
                                    { label: 'Lighting', status: 'Auto-calibrated' }
                                ].map(item => (
                                    <div key={item.label} className="flex items-center justify-between">
                                        <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.status}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '28px' }}>
                    <div className="flex items-center justify-between mb-md">
                        <div>
                            <div className="elegant-title">{mode === 'create' ? 'Create Account' : 'Authenticate'}</div>
                            <h3 style={{ marginTop: '6px' }}>{mode === 'create' ? 'Set Workspace Credentials' : 'Enter Workspace Credentials'}</h3>
                        </div>
                        <div className="status-dot status-online"></div>
                    </div>

                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontWeight: 600 }}>Employee ID</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="EMP-001"
                                value={employeeId}
                                onChange={(e) => setEmployeeId(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontWeight: 600 }}>Password</label>
                            <input
                                type="password"
                                className="input"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div className="flex items-center justify-between" style={{ marginTop: '4px' }}>
                            <label className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}>
                                <input type="checkbox" style={{ accentColor: '#63f4ff' }} />
                                Remember this device
                            </label>
                            <button
                                type="button"
                                className="btn-ghost btn-sm"
                                onClick={() => setMode(mode === 'login' ? 'create' : 'login')}
                                style={{ color: 'var(--primary)' }}
                            >
                                {mode === 'login' ? 'Create account' : 'Use existing account'}
                            </button>
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            style={{ width: '100%', marginTop: '8px' }}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Launching...' : 'Launch Secure Session'}
                        </button>
                    </form>
                    <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'grid', gap: '10px' }}>
                        <div className="flex items-center gap-3">
                            <div className="status-dot status-success"></div>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Private compute • No raw imagery leaves device</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="status-dot status-warning"></div>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Camera permission required for signal capture</span>
                        </div>
                        {error && (
                            <div style={{ color: 'var(--error)', fontSize: '13px' }}>
                                {error}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
