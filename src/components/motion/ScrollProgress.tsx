'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';

interface ScrollProgressProps {
    className?: string;
    height?: number;
    color?: string;
    backgroundColor?: string;
}

export default function ScrollProgress({
    className = '',
    height = 3,
}: ScrollProgressProps) {
    const progressRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        registerGsapPlugins();

        const updateProgress = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const currentProgress = (window.scrollY / scrollHeight) * 100;
            setProgress(Math.min(100, Math.max(0, currentProgress)));
        };

        // Initial update
        updateProgress();

        // Use ScrollTrigger for smooth updates
        ScrollTrigger.create({
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                setProgress(self.progress * 100);
            },
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return (
        <div
            ref={progressRef}
            className={`scroll-progress ${className}`}
            style={{
                width: `${progress}%`,
                height: `${height}px`,
            }}
            aria-hidden="true"
        />
    );
}
