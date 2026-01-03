'use client';

import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';

interface PinSectionProps {
    children: React.ReactNode;
    className?: string;
    pinDuration?: string;
    scrub?: boolean | number;
    start?: string;
    end?: string;
    markers?: boolean;
    onProgress?: (progress: number) => void;
}

export default function PinSection({
    children,
    className = '',
    pinDuration = '+=100%',
    scrub = 1,
    start = 'top top',
    end,
    markers = false,
    onProgress,
}: PinSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<ScrollTrigger | null>(null);

    useEffect(() => {
        registerGsapPlugins();

        if (!containerRef.current) return;

        const endValue = end || `+=${containerRef.current.offsetHeight}`;

        triggerRef.current = ScrollTrigger.create({
            trigger: containerRef.current,
            start,
            end: endValue,
            pin: true,
            scrub,
            markers,
            onUpdate: (self) => {
                onProgress?.(self.progress);
            },
        });

        return () => {
            triggerRef.current?.kill();
        };
    }, [start, end, scrub, markers, onProgress, pinDuration]);

    return (
        <div ref={containerRef} className={`pin-section ${className}`}>
            {children}
        </div>
    );
}
