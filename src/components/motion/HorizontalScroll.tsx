'use client';

import { useRef, useEffect } from 'react';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';

interface HorizontalScrollProps {
    children: React.ReactNode;
    className?: string;
    panelSelector?: string;
    speed?: number;
    start?: string;
    end?: string;
}

export default function HorizontalScroll({
    children,
    className = '',
    panelSelector = '.horizontal-panel',
    speed = 1,
    start = 'top top',
    end,
}: HorizontalScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsapPlugins();

        if (!containerRef.current || !wrapperRef.current) return;

        const panels = wrapperRef.current.querySelectorAll(panelSelector);
        if (!panels.length) return;

        // Calculate total width
        const totalWidth = Array.from(panels).reduce(
            (acc, panel) => acc + (panel as HTMLElement).offsetWidth,
            0
        );
        const scrollDistance = totalWidth - window.innerWidth;

        const ctx = gsap.context(() => {
            gsap.to(wrapperRef.current, {
                x: -scrollDistance,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start,
                    end: end || `+=${scrollDistance * speed}`,
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                },
            });
        });

        return () => ctx.revert();
    }, [panelSelector, speed, start, end]);

    return (
        <div ref={containerRef} className={`overflow-hidden ${className}`}>
            <div
                ref={wrapperRef}
                className="flex flex-nowrap h-full"
                style={{ willChange: 'transform' }}
            >
                {children}
            </div>
        </div>
    );
}
