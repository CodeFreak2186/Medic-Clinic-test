'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    strength?: number;
    onClick?: () => void;
    href?: string;
}

export default function MagneticButton({
    children,
    className = '',
    style,
    strength = 0.3,
    onClick,
    href,
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
    const contentRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        registerGsapPlugins();
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!buttonRef.current || !contentRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = (e.clientX - centerX) * strength;
        const deltaY = (e.clientY - centerY) * strength;

        gsap.to(buttonRef.current, {
            x: deltaX,
            y: deltaY,
            duration: 0.4,
            ease: 'power2.out',
        });

        gsap.to(contentRef.current, {
            x: deltaX * 0.3,
            y: deltaY * 0.3,
            duration: 0.4,
            ease: 'power2.out',
        });
    };

    const handleMouseLeave = () => {
        gsap.to(buttonRef.current, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
        });

        gsap.to(contentRef.current, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
        });
    };

    const Tag = href ? 'a' : 'button';

    return (
        <Tag
            ref={buttonRef as any}
            className={className}
            onClick={onClick}
            href={href}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'inline-block', ...style }}
        >
            <span ref={contentRef} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {children}
            </span>
        </Tag>
    );
}
