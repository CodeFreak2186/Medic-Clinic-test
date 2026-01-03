'use client';

import { useEffect, useRef } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';

interface FloatingShapesProps {
    variant?: 'hero' | 'minimal' | 'dense';
}

export default function FloatingShapes({ variant = 'hero' }: FloatingShapesProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsapPlugins();

        if (!containerRef.current) return;

        const shapes = containerRef.current.querySelectorAll('.floating-shape');

        // Parallax on mouse move
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            shapes.forEach((shape, i) => {
                const depth = (i % 3) + 1;
                const moveX = (clientX - centerX) / (50 * depth);
                const moveY = (clientY - centerY) / (50 * depth);

                gsap.to(shape, {
                    x: moveX,
                    y: moveY,
                    rotateX: moveY * 0.5,
                    rotateY: moveX * 0.5,
                    duration: 0.8,
                    ease: 'power2.out',
                });
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Initial floating animation
        shapes.forEach((shape, i) => {
            gsap.to(shape, {
                y: '+=20',
                rotation: '+=5',
                duration: 3 + (i * 0.5),
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
                delay: i * 0.2,
            });
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const shapes = variant === 'hero' ? [
        { type: 'ring', size: 180, top: '10%', left: '5%', delay: 0 },
        { type: 'sphere', size: 100, top: '20%', right: '10%', delay: 0.2 },
        { type: 'cube', size: 60, top: '60%', left: '8%', delay: 0.4 },
        { type: 'ring', size: 120, bottom: '15%', right: '5%', delay: 0.6 },
        { type: 'sphere', size: 80, top: '45%', right: '20%', delay: 0.8 },
        { type: 'cube', size: 50, bottom: '30%', left: '15%', delay: 1 },
        { type: 'dots', size: 200, top: '30%', left: '20%', delay: 0.3 },
    ] : variant === 'minimal' ? [
        { type: 'ring', size: 140, top: '15%', right: '8%', delay: 0 },
        { type: 'sphere', size: 70, bottom: '20%', left: '5%', delay: 0.3 },
    ] : [
        { type: 'ring', size: 160, top: '5%', left: '3%', delay: 0 },
        { type: 'sphere', size: 90, top: '15%', right: '8%', delay: 0.1 },
        { type: 'cube', size: 55, top: '40%', left: '6%', delay: 0.2 },
        { type: 'ring', size: 100, top: '55%', right: '12%', delay: 0.3 },
        { type: 'sphere', size: 75, bottom: '25%', left: '10%', delay: 0.4 },
        { type: 'cube', size: 45, bottom: '10%', right: '6%', delay: 0.5 },
        { type: 'ring', size: 130, top: '75%', left: '18%', delay: 0.6 },
        { type: 'sphere', size: 60, top: '85%', right: '20%', delay: 0.7 },
    ];

    return (
        <div
            ref={containerRef}
            style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                perspective: '1200px',
                perspectiveOrigin: '50% 50%',
            }}
        >
            {shapes.map((shape, i) => (
                <div
                    key={i}
                    className="floating-shape"
                    style={{
                        position: 'absolute',
                        top: shape.top,
                        left: shape.left,
                        right: shape.right,
                        bottom: shape.bottom,
                        width: shape.size,
                        height: shape.size,
                        transformStyle: 'preserve-3d',
                        opacity: 0.6,
                    }}
                >
                    {shape.type === 'ring' && (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                border: '2px solid rgba(10, 125, 255, 0.15)',
                                borderRadius: '50%',
                                transform: 'rotateX(60deg)',
                                boxShadow: '0 0 20px rgba(10, 125, 255, 0.05)',
                            }}
                        />
                    )}
                    {shape.type === 'sphere' && (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle at 30% 30%, rgba(10, 125, 255, 0.12), rgba(10, 125, 255, 0.02))',
                                boxShadow: 'inset 0 0 40px rgba(10, 125, 255, 0.08), 0 0 30px rgba(10, 125, 255, 0.03)',
                            }}
                        />
                    )}
                    {shape.type === 'cube' && (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                transformStyle: 'preserve-3d',
                                animation: `rotateCube ${20 + i * 5}s linear infinite`,
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    border: '1.5px solid rgba(10, 125, 255, 0.12)',
                                    borderRadius: '8px',
                                    background: 'linear-gradient(135deg, rgba(10, 125, 255, 0.04), transparent)',
                                }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    width: '100%',
                                    height: '100%',
                                    border: '1.5px solid rgba(10, 125, 255, 0.08)',
                                    borderRadius: '8px',
                                    transform: `rotateY(90deg) translateZ(${shape.size / 2}px)`,
                                }}
                            />
                        </div>
                    )}
                    {shape.type === 'dots' && (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(5, 1fr)',
                                gridTemplateRows: 'repeat(5, 1fr)',
                                gap: '12px',
                                opacity: 0.4,
                            }}
                        >
                            {Array.from({ length: 25 }).map((_, j) => (
                                <div
                                    key={j}
                                    style={{
                                        width: '4px',
                                        height: '4px',
                                        borderRadius: '50%',
                                        background: 'rgba(10, 125, 255, 0.3)',
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <style jsx>{`
        @keyframes rotateCube {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }
      `}</style>
        </div>
    );
}
