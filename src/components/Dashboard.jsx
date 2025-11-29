import React, { useState } from 'react';
import MainLayout from './MainLayout';

const Dashboard = ({ onNewAssessment }) => {
    const [dateRange, setDateRange] = useState('7days');

    const metrics = {
        totalAssessments: 1247,
        avgStress: 42,
        wellbeingScore: 73,
        activeAlerts: 5
    };

    const recentAssessments = [
        { id: 1, date: '2024-01-15', employee: 'EMP-001', name: 'John Doe', stress: 35, fatigue: 40, status: 'Good' },
        { id: 2, date: '2024-01-15', employee: 'EMP-002', name: 'Jane Smith', stress: 68, fatigue: 72, status: 'Alert' },
        { id: 3, date: '2024-01-14', employee: 'EMP-003', name: 'Bob Johnson', stress: 45, fatigue: 50, status: 'Fair' },
        { id: 4, date: '2024-01-14', employee: 'EMP-004', name: 'Alice Williams', stress: 28, fatigue: 32, status: 'Good' },
        { id: 5, date: '2024-01-13', employee: 'EMP-005', name: 'Charlie Brown', stress: 72, fatigue: 78, status: 'Alert' },
    ];

    const departmentData = [
        { name: 'Engineering', avgStress: 48, employees: 45 },
        { name: 'Sales', avgStress: 62, employees: 32 },
        { name: 'Marketing', avgStress: 38, employees: 28 },
        { name: 'Operations', avgStress: 41, employees: 37 },
    ];

    const getStatusBadge = (status) => {
        const classMap = {
            'Good': 'badge-success',
            'Fair': 'badge-warning',
            'Alert': 'badge-error'
        };
        return <span className={`badge ${classMap[status]}`}>{status}</span>;
    };

    return (
        <MainLayout>
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                    <div className="elegant-title">Executive View</div>
                    <h1 style={{ marginTop: '6px' }}>Wellness Command</h1>
                    <p className="text-muted mt-sm">Live signals across your org with local-first guarantees.</p>
                </div>
                <div className="flex gap-md">
                    <select className="input" value={dateRange} onChange={(e) => setDateRange(e.target.value)} style={{ width: '160px' }}>
                        <option value="7days">Last 7 Days</option>
                        <option value="30days">Last 30 Days</option>
                        <option value="90days">Last 90 Days</option>
                    </select>
                    <button className="btn-primary" onClick={onNewAssessment}>
                        New Assessment
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-lg">
                {[
                    { label: 'Total Assessments', value: metrics.totalAssessments.toLocaleString(), trend: '↑ 12%', tone: 'var(--primary)' },
                    { label: 'Avg Stress', value: `${metrics.avgStress}%`, trend: '↓ 5%', tone: 'var(--warning)' },
                    { label: 'Wellbeing Score', value: `${metrics.wellbeingScore}/100`, trend: '↑ 8%', tone: 'var(--success)' },
                    { label: 'Active Alerts', value: metrics.activeAlerts, trend: 'Needs review', tone: 'var(--danger)' }
                ].map(card => (
                    <div key={card.label} className="glass-card" style={{ padding: '16px' }}>
                        <div className="text-muted" style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{card.label}</div>
                        <div style={{ fontSize: '30px', fontWeight: 700, color: card.tone, marginTop: '6px' }}>{card.value}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '4px' }}>{card.trend}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-lg">
                <div className="glass-panel" style={{ padding: '20px' }}>
                    <div className="flex items-center justify-between mb-md">
                        <div>
                            <div className="elegant-title">Stress Trend</div>
                            <h3>Signal trajectory</h3>
                        </div>
                        <button className="btn-ghost btn-sm">View details</button>
                    </div>
                    <div style={{ height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px dashed var(--border)', borderRadius: '12px' }}>
                        <div className="text-muted">📊 Integrate a chart library to render trendlines</div>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '20px' }}>
                    <div className="flex items-center justify-between mb-md">
                        <div>
                            <div className="elegant-title">Department Load</div>
                            <h3>Where to intervene</h3>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        {departmentData.map(dept => (
                            <div key={dept.name}>
                                <div className="flex justify-between mb-sm">
                                    <span style={{ fontSize: '14px', fontWeight: 500 }}>{dept.name}</span>
                                    <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{dept.avgStress}%</span>
                                </div>
                                <div style={{
                                    height: '8px',
                                    backgroundColor: 'var(--panel)',
                                    borderRadius: 'var(--radius-sm)',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${dept.avgStress}%`,
                                        backgroundColor: dept.avgStress > 60 ? 'var(--error)' : dept.avgStress > 40 ? 'var(--warning)' : 'var(--success)',
                                        transition: 'width 0.3s ease'
                                    }}></div>
                                </div>
                                <div className="text-muted" style={{ fontSize: '12px', marginTop: '2px' }}>
                                    {dept.employees} employees
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '20px', display: 'grid', gap: '12px' }}>
                    <div className="elegant-title">Active Alerts</div>
                    {recentAssessments.slice(0, 4).map(item => (
                        <div key={item.id} className="glass-card" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ fontWeight: 700 }}>{item.name}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{item.employee} • {item.date}</div>
                            </div>
                            {getStatusBadge(item.status)}
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '20px' }}>
                <div className="flex justify-between items-center mb-md">
                    <div>
                        <div className="elegant-title">Recent Assessments</div>
                        <h3>Signal log</h3>
                    </div>
                    <div className="flex gap-sm">
                        <input
                            type="text"
                            className="input"
                            placeholder="Search..."
                            style={{ width: '220px' }}
                        />
                        <button className="btn-ghost btn-sm">Filter</button>
                    </div>
                </div>
                <div className="table-container">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Stress</th>
                                <th>Fatigue</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAssessments.map(assessment => (
                                <tr key={assessment.id}>
                                    <td>{assessment.date}</td>
                                    <td>{assessment.employee}</td>
                                    <td>{assessment.name}</td>
                                    <td>{assessment.stress}%</td>
                                    <td>{assessment.fatigue}%</td>
                                    <td>{getStatusBadge(assessment.status)}</td>
                                    <td>
                                        <button className="btn-ghost btn-sm">View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </MainLayout>
    );
};

export default Dashboard;
