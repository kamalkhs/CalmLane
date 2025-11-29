import React, { useEffect, useRef } from 'react';

const LiveFace = ({ imageSrc, metrics }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!imageSrc || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = imageSrc;

        let animationFrameId;

        img.onload = () => {
            canvas.width = 300;
            canvas.height = 300;

            const draw = () => {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Create circular clipping path
                ctx.save();
                ctx.beginPath();
                ctx.arc(150, 150, 140, 0, Math.PI * 2);
                ctx.clip();

                // Draw the image with slight desaturation for elegance
                ctx.globalAlpha = 0.9;
                ctx.drawImage(img, 0, 0, 300, 300);
                ctx.restore();

                // Elegant gold border
                ctx.beginPath();
                ctx.arc(150, 150, 142, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Subtle inner ring
                ctx.beginPath();
                ctx.arc(150, 150, 139, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(212, 175, 55, 0.2)';
                ctx.lineWidth = 1;
                ctx.stroke();

                animationFrameId = requestAnimationFrame(draw);
            };

            draw();
        };

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [imageSrc]);

    if (!imageSrc) {
        return (
            <div
                className="relative flex items-center justify-center text-text-muted"
                style={{
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(105,240,197,0.12))',
                    border: '2px solid rgba(105,240,197,0.2)'
                }}
            >
                <span className="relative z-10 text-sm font-light tracking-wide">Awaiting Capture</span>
            </div>
        );
    }

    return (
        <div className="relative animate-scale-in">
            <canvas
                ref={canvasRef}
                className="rounded-full transition-all duration-300"
                style={{
                    boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), 0 0 0 1px rgba(212, 175, 55, 0.1)'
                }}
            />
            {metrics && (
                <div
                    className="absolute px-5 py-2 glass-strong rounded-full"
                    style={{
                        bottom: '-16px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        border: '1px solid rgba(105,240,197,0.3)',
                        backdropFilter: 'blur(12px)'
                    }}
                >
                    <div className="flex items-center gap-2">
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 0 6px rgba(105,240,197,0.18)' }}></div>
                        <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                            Live Analysis
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LiveFace;
