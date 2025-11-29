import React from 'react';

const Coach = () => {
    const dummyCoachData = {
        actions: [
            'Silence notifications for 30 minutes; finish one task before checking inbox.',
            'Take a 5-minute breathing reset and shoulder roll; sip water.',
            'Stand up and walk for 3–5 minutes to reduce fatigue signals.',
            'Batch non-urgent pings until after your next break.',
            'Plan a 7–8 hour sleep window tonight; dim screens 60 minutes before bed.'
        ],
        personaSummary: 'Supportive, privacy-first coach offering balanced nudges.',
        metrics: {
            stress: 45,
            fatigue: 52,
            sleep: 68,
            mood: 'neutral'
        }
    };

    return (
        <div className="min-h-screen w-full text-text-main flex flex-col">
            <header
                className="glass-strong sticky top-0 z-50"
                style={{
                    padding: '18px 28px',
                    borderBottom: '1px solid var(--border)',
                    backdropFilter: 'blur(18px)'
                }}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div style={{
                            width: '46px',
                            height: '46px',
                            borderRadius: '14px',
                            background: 'linear-gradient(135deg, rgba(99,244,255,0.24), rgba(255,184,107,0.2))',
                            border: '1px solid rgba(255,255,255,0.08)',
                            display: 'grid',
                            placeItems: 'center'
                        }}>
                            <span className="text-lg">💡</span>
                        </div>
                        <div>
                            <div className="elegant-title">Recovery Coach</div>
                            <h3 style={{ margin: 0 }}>Personalized Wellbeing Recommendations</h3>
                        </div>
                    </div>

                    <button
                        onClick={() => window.location.href = '/'}
                        className="btn btn-secondary px-6 py-2"
                    >
                        ← Back to Dashboard
                    </button>
                </div>
            </header>

            <main style={{ padding: '32px 40px', width: '100%', maxWidth: '1000px', margin: '0 auto', flex: 1 }}>
                <div className="space-y-6 animate-fade-in">
                    {/* Metrics Overview */}
                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h4 className="text-xl font-serif font-semibold mb-4 flex items-center gap-2">
                            <span className="text-2xl opacity-80">📊</span>
                            Current Metrics
                        </h4>
                        <div className="grid grid-cols-4 gap-4">
                            {[
                                { label: 'Stress', value: `${dummyCoachData.metrics.stress}%`, icon: '🧘', tone: dummyCoachData.metrics.stress > 50 ? 'var(--danger)' : 'var(--primary)' },
                                { label: 'Fatigue', value: `${dummyCoachData.metrics.fatigue}%`, icon: '⚡', tone: dummyCoachData.metrics.fatigue > 60 ? 'var(--warning)' : 'var(--info)' },
                                { label: 'Sleep', value: `${dummyCoachData.metrics.sleep}%`, icon: '🌙', tone: 'var(--accent)' },
                                { label: 'Mood', value: dummyCoachData.metrics.mood, icon: '😊', tone: 'var(--primary)' }
                            ].map(card => (
                                <div key={card.label} className="glass-card" style={{ padding: '16px' }}>
                                    <div className="flex items-center justify-between">
                                        <span style={{ color: 'var(--text-muted)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{card.label}</span>
                                        <span className="text-lg">{card.icon}</span>
                                    </div>
                                    <div style={{ fontSize: '20px', fontWeight: 700, marginTop: '8px', color: card.tone }}>{card.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Coach Recommendations */}
                    <div className="glass-panel" style={{ padding: '24px' }}>
                        <h4 className="text-xl font-serif font-semibold mb-2 gold-text flex items-center gap-2">
                            <span className="text-2xl opacity-80">💡</span>
                            Recommended Actions
                        </h4>
                        <p className="text-sm text-text-muted mb-6">
                            {dummyCoachData.personaSummary}
                        </p>
                        <div className="space-y-4">
                            {dummyCoachData.actions.map((action, idx) => (
                                <div
                                    key={idx}
                                    className="glass-card"
                                    style={{
                                        padding: '18px',
                                        background: 'rgba(99, 244, 255, 0.08)',
                                        border: '1px solid rgba(99, 244, 255, 0.2)',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className="flex-shrink-0"
                                            style={{
                                                width: '32px',
                                                height: '32px',
                                                borderRadius: '50%',
                                                background: 'rgba(99, 244, 255, 0.2)',
                                                border: '1px solid rgba(99, 244, 255, 0.3)',
                                                display: 'grid',
                                                placeItems: 'center',
                                                fontWeight: 700,
                                                fontSize: '14px',
                                                color: 'var(--primary)'
                                            }}
                                        >
                                            {idx + 1}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <p className="text-base text-text-main font-light" style={{ lineHeight: '1.6' }}>
                                                {action}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="glass-panel" style={{ padding: '20px' }}>
                        <div className="flex items-center gap-3">
                            <div className="status-dot status-success"></div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '14px' }}>Privacy-First Analysis</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>All processing happens locally on your device. No data is uploaded.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Coach;
