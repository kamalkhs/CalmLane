import React, { useEffect, useRef } from 'react';

const AnimatedAvatar = ({ avatarState }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!avatarState || !canvasRef.current) return;

        const ctx = canvasRef.current.getContext('2d');
        const w = 320;
        const h = 360;
        canvasRef.current.width = w;
        canvasRef.current.height = h;

        let animId;
        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(255,255,255,0.02)';
            ctx.fillRect(0, 0, w, h);

            if (avatarState.points && avatarState.points.length > 0) {
                ctx.strokeStyle = 'rgba(99, 244, 255, 0.8)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                avatarState.points.forEach((p, idx) => {
                    const x = p.x * w;
                    const y = p.y * h;
                    if (idx === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                });
                ctx.closePath();
                ctx.stroke();

                // Draw key points
                ctx.fillStyle = 'rgba(255,184,107,0.9)';
                avatarState.points.slice(0, 40).forEach(p => {
                    ctx.beginPath();
                    ctx.arc(p.x * w, p.y * h, 2, 0, Math.PI * 2);
                    ctx.fill();
                });
            }

            animId = requestAnimationFrame(draw);
        };

        draw();
        return () => {
            if (animId) cancelAnimationFrame(animId);
        };
    }, [avatarState]);

    if (!avatarState) {
        return (
            <div className="glass-card" style={{ width: '320px', height: '360px', display: 'grid', placeItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>Avatar will appear after capture</span>
            </div>
        );
    }

    return (
        <div className="glass-card" style={{ width: '320px', height: '360px' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
            <div style={{ padding: '8px', color: 'var(--text-secondary)', fontSize: '12px' }}>
                Expression: {avatarState.expression} • Pose roll/pitch/yaw: {avatarState.pose.roll.toFixed(2)}/{avatarState.pose.pitch.toFixed(2)}/{avatarState.pose.yaw.toFixed(2)}
            </div>
        </div>
    );
};

export default AnimatedAvatar;
