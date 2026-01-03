'use client';

import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';

interface AnimatedSectionProps {
    children: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    animation?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn' | 'none';
    delay?: number;
    duration?: number;
    start?: string;
    staggerChildren?: string;
    staggerDelay?: number;
    once?: boolean;
}

export default function AnimatedSection({
    children,
    className = '',
    style,
    animation = 'fadeInUp',
    delay = 0,
    duration = 0.8,
    start = 'top 85%',
    staggerChildren,
    staggerDelay = 0.1,
    once = false,
}: AnimatedSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsapPlugins();

        if (!sectionRef.current || animation === 'none') return;

        const animationConfig: Record<string, { from: gsap.TweenVars; to: gsap.TweenVars }> = {
            fadeInUp: {
                from: { opacity: 0, y: 60 },
                to: { opacity: 1, y: 0 },
            },
            fadeInLeft: {
                from: { opacity: 0, x: -60 },
                to: { opacity: 1, x: 0 },
            },
            fadeInRight: {
                from: { opacity: 0, x: 60 },
                to: { opacity: 1, x: 0 },
            },
            scaleIn: {
                from: { opacity: 0, scale: 0.9 },
                to: { opacity: 1, scale: 1 },
            },
        };

        const config = animationConfig[animation];
        if (!config) return;

        const ctx = gsap.context(() => {
            const targets = staggerChildren
                ? sectionRef.current!.querySelectorAll(staggerChildren)
                : [sectionRef.current!];

            gsap.fromTo(
                targets,
                config.from,
                {
                    ...config.to,
                    duration,
                    delay,
                    stagger: staggerChildren ? staggerDelay : 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start,
                        toggleActions: once ? 'play none none none' : 'play none none reverse',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, [animation, delay, duration, start, staggerChildren, staggerDelay, once]);

    return (
        <div ref={sectionRef} className={className} style={style}>
            {children}
        </div>
    );
}
