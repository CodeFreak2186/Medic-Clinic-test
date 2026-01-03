'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';

interface TextRevealProps {
    children: string;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
    className?: string;
    type?: 'words' | 'chars';
    stagger?: number;
    duration?: number;
    delay?: number;
    scrollTrigger?: boolean;
    start?: string;
    once?: boolean;
}

export default function TextReveal({
    children,
    as: Tag = 'span',
    className = '',
    type = 'words',
    stagger = 0.03,
    duration = 0.8,
    delay = 0,
    scrollTrigger = true,
    start = 'top 80%',
    once = false,
}: TextRevealProps) {
    const containerRef = useRef<HTMLElement>(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        registerGsapPlugins();
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (!isReady || !containerRef.current) return;

        const element = containerRef.current;
        const text = children;

        // Split text into parts
        let parts: string[];
        if (type === 'chars') {
            parts = text.split('');
        } else {
            parts = text.split(' ');
        }

        // Create the HTML structure
        element.innerHTML = '';
        parts.forEach((part, i) => {
            const wrapper = document.createElement('span');
            wrapper.style.display = 'inline-block';
            wrapper.style.overflow = 'hidden';
            wrapper.style.verticalAlign = 'bottom';

            const inner = document.createElement('span');
            inner.textContent = type === 'chars' ? part : part + (i < parts.length - 1 ? '\u00A0' : '');
            inner.style.display = 'inline-block';
            inner.style.transform = 'translateY(110%)';
            inner.className = 'text-reveal-inner';

            wrapper.appendChild(inner);
            element.appendChild(wrapper);
        });

        const inners = element.querySelectorAll('.text-reveal-inner');

        const ctx = gsap.context(() => {
            if (scrollTrigger) {
                gsap.to(inners, {
                    y: '0%',
                    duration,
                    stagger,
                    delay,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: element,
                        start,
                        toggleActions: once ? 'play none none none' : 'play none none reverse',
                    },
                });
            } else {
                gsap.to(inners, {
                    y: '0%',
                    duration,
                    stagger,
                    delay,
                    ease: 'power3.out',
                });
            }
        });

        return () => {
            ctx.revert();
            element.textContent = text;
        };
    }, [isReady, children, type, stagger, duration, delay, scrollTrigger, start, once]);

    // @ts-expect-error - Dynamic tag type
    return <Tag ref={containerRef} className={className}>{children}</Tag>;
}
