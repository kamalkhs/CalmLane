import React from 'react';

const MetricCard = ({
    label,
    value,
    max = 100,
    unit = '%',
    type = 'linear',
    icon = null,
    trend = null,
    recommendation = null,
    color = 'primary'
}) => {
    const percentage = max > 0 ? (value / max) * 100 : 0;

    const getColorClasses = () => {
        if (color === 'primary') return 'text-primary';
        if (color === 'success') return 'text-success';
        if (color === 'warning') return 'text-warning';
        if (color === 'danger') return 'text-danger';
        if (color === 'info') return 'text-info';
        if (color === 'bronze') return 'text-accent';
        return 'text-primary';
    };

    const getGradientColor = () => {
        if (color === 'primary') return '#d4af37';
        if (color === 'success') return '#81a263';
        if (color === 'warning') return '#c9a66b';
        if (color === 'danger') return '#b87c7c';
        if (color === 'info') return '#7b8fa3';
        if (color === 'bronze') return '#8b7355';
        return '#d4af37';
    };

    const colorClass = getColorClasses();
    const gradientColor = getGradientColor();

    if (type === 'circular') {
        const circumference = 2 * Math.PI * 54;
        const strokeDashoffset = circumference - (percentage / 100) * circumference;

        return (
            <div className="metric-card animate-fade-in">
                <div className="flex flex-col items-center gap-4">
                    {icon && <div className="text-3xl opacity-80">{icon}</div>}

                    <div className="relative w-32 h-32">
                        <svg className="transform -rotate-90" width="128" height="128">
                            {/* Background circle */}
                            <circle
                                cx="64"
                                cy="64"
                                r="54"
                                stroke="rgba(74, 85, 104, 0.2)"
                                strokeWidth="6"
                                fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="64"
                                cy="64"
                                r="54"
                                stroke={gradientColor}
                                strokeWidth="6"
                                fill="none"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                                style={{ opacity: 0.9 }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-3xl font-serif font-semibold ${colorClass}`}>
                                {value}{unit}
                            </span>
                        </div>
                    </div>

                    <div className="text-center">
                        <div className="metric-label">{label}</div>
                        {trend && (
                            <div className={`text-xs mt-2 flex items-center gap-1 justify-center ${trend > 0 ? 'text-success' : 'text-danger'}`}>
                                <span>{trend > 0 ? '↑' : '↓'}</span>
                                <span>{Math.abs(trend)}%</span>
                            </div>
                        )}
                    </div>

                    {recommendation && (
                        <p
                            className="text-xs text-text-muted text-center mt-2 px-4 py-3 rounded-lg"
                            style={{
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid rgba(105,240,197,0.1)'
                            }}
                        >
                            {recommendation}
                        </p>
                    )}
                </div>
            </div>
        );
    }

    // Linear type
    return (
        <div className="metric-card animate-fade-in">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    {icon && <span className="text-2xl opacity-80">{icon}</span>}
                    <span className="metric-label">{label}</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className={`text-3xl font-serif font-semibold ${colorClass}`}>
                        {value}{unit}
                    </span>
                    {trend && (
                        <span className={`text-sm ${trend > 0 ? 'text-success' : 'text-danger'}`}>
                            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                        </span>
                    )}
                </div>
            </div>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{
                        width: `${percentage}%`,
                        background: `linear-gradient(90deg, ${gradientColor}dd, ${gradientColor})`
                    }}
                ></div>
            </div>

            {recommendation && (
                <p className="text-sm text-text-secondary mt-4 leading-relaxed">
                    {recommendation}
                </p>
            )}
        </div>
    );
};

export default MetricCard;
