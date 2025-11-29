import React from 'react';

const AnimatedBackground = ({ variant = 'subtle' }) => {
    // Elegant, minimal background with subtle gradient mesh
    if (variant === 'subtle' || variant === 'orbs') {
        return (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Subtle gradient overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(139, 115, 85, 0.02) 0%, transparent 50%)',
                    }}
                />

                {/* Very subtle accent glow */}
                <div
                    className="absolute top-0 left-0 w-1/2 h-1/2 opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
            </div>
        );
    }

    return null;
};

export default AnimatedBackground;
