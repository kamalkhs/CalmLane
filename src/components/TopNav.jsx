import React, { useState } from 'react';

const TopNav = ({ onMenuClick, user = { name: 'EMP-001', initials: 'E1' } }) => {
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <div className="top-nav">
            {/* Left Section */}
            <div className="flex items-center gap-md">
                <button
                    className="btn-ghost btn-sm"
                    onClick={onMenuClick}
                    aria-label="Toggle sidebar"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>

                <div className="flex items-center gap-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                        <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                    <span style={{ fontWeight: 600, fontSize: '16px' }}>CalmLane</span>
                </div>
            </div>

            {/* Center Section - Search */}
            <div style={{ flex: 1, maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        className="input"
                        placeholder="Search assessments, employees, reports..."
                        style={{ paddingLeft: '36px' }}
                    />
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.35-4.35"></path>
                    </svg>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-md">
                {/* Notifications */}
                <button className="btn-ghost btn-sm" style={{ position: 'relative' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                    <span style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        width: '8px',
                        height: '8px',
                        backgroundColor: 'var(--error)',
                        borderRadius: '50%'
                    }}></span>
                </button>

                {/* Help */}
                <button className="btn-ghost btn-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                        <line x1="12" y1="17" x2="12.01" y2="17"></line>
                    </svg>
                </button>

                {/* User Menu */}
                <div style={{ position: 'relative' }}>
                    <button
                        className="btn-ghost"
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        style={{ gap: 'var(--space-sm)' }}
                    >
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--primary)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '12px',
                            fontWeight: 600
                        }}>
                            {user.initials}
                        </div>
                        <span style={{ fontSize: '14px' }}>{user.name}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>

                    {showUserMenu && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            right: 0,
                            marginTop: 'var(--space-sm)',
                            width: '200px',
                            backgroundColor: 'white',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-md)',
                            boxShadow: 'var(--shadow-lg)',
                            padding: 'var(--space-sm)',
                            zIndex: 1000
                        }}>
                            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'flex-start' }}>
                                Profile
                            </button>
                            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'flex-start' }}>
                                Settings
                            </button>
                            <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: 'var(--space-sm) 0' }}></div>
                            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--error)' }}>
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TopNav;
