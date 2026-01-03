'use client';

import { useRef, useEffect, useState, ReactNode } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';

interface Card3DProps {
    children: ReactNode;
    className?: string;
    intensity?: number;
    glare?: boolean;
}

export default function Card3D({
    children,
    className = '',
    intensity = 15,
    glare = true
}: Card3DProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const glareRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        registerGsapPlugins();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const rotateX = (mouseY / (rect.height / 2)) * -intensity;
        const rotateY = (mouseX / (rect.width / 2)) * intensity;

        gsap.to(cardRef.current, {
            rotateX,
            rotateY,
            transformPerspective: 1000,
            duration: 0.4,
            ease: 'power2.out',
        });

        // Update glare position
        if (glareRef.current && glare) {
            const glareX = ((e.clientX - rect.left) / rect.width) * 100;
            const glareY = ((e.clientY - rect.top) / rect.height) * 100;
            glareRef.current.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.3) 0%, transparent 60%)`;
        }
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
        gsap.to(cardRef.current, {
            scale: 1.02,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 40px rgba(10, 125, 255, 0.1)',
            duration: 0.3,
            ease: 'power2.out',
        });
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.03), 0 2px 4px rgba(0, 0, 0, 0.02), 0 12px 24px rgba(0, 0, 0, 0.04)',
            duration: 0.5,
            ease: 'power3.out',
        });
    };

    return (
        <div
            ref={cardRef}
            className={`card ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: 'preserve-3d',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {glare && (
                <div
                    ref={glareRef}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        opacity: isHovered ? 1 : 0,
                        transition: 'opacity 0.3s',
                        zIndex: 1,
                    }}
                />
            )}
            <div style={{ transform: 'translateZ(20px)', position: 'relative', zIndex: 2 }}>
                {children}
            </div>
        </div>
    );
}
