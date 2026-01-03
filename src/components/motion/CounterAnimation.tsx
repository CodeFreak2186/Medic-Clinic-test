'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, ScrollTrigger, registerGsapPlugins } from '@/lib/gsap/config';

interface CounterAnimationProps {
    endValue: number;
    startValue?: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    className?: string;
    scrollTrigger?: boolean;
    start?: string;
    once?: boolean;
}

export default function CounterAnimation({
    endValue,
    startValue = 0,
    duration = 2,
    prefix = '',
    suffix = '',
    decimals = 0,
    className = '',
    scrollTrigger = true,
    start = 'top 80%',
    once = true,
}: CounterAnimationProps) {
    const elementRef = useRef<HTMLSpanElement>(null);
    const counterRef = useRef({ value: startValue });
    const [displayValue, setDisplayValue] = useState(
        prefix + startValue.toFixed(decimals) + suffix
    );

    useEffect(() => {
        registerGsapPlugins();

        if (!elementRef.current) return;

        counterRef.current.value = startValue;
        setDisplayValue(prefix + startValue.toFixed(decimals) + suffix);

        const animation = {
            value: endValue,
            duration,
            ease: 'power2.out',
            onUpdate: () => {
                setDisplayValue(
                    prefix + counterRef.current.value.toFixed(decimals) + suffix
                );
            },
        };

        let ctx: gsap.Context;

        if (scrollTrigger) {
            ctx = gsap.context(() => {
                gsap.to(counterRef.current, {
                    ...animation,
                    scrollTrigger: {
                        trigger: elementRef.current,
                        start,
                        toggleActions: once ? 'play none none none' : 'play none none reverse',
                        onLeaveBack: once ? undefined : () => {
                            counterRef.current.value = startValue;
                            setDisplayValue(prefix + startValue.toFixed(decimals) + suffix);
                        },
                    },
                });
            });
        } else {
            ctx = gsap.context(() => {
                gsap.to(counterRef.current, animation);
            });
        }

        return () => ctx.revert();
    }, [endValue, startValue, duration, prefix, suffix, decimals, scrollTrigger, start, once]);

    return (
        <span ref={elementRef} className={className}>
            {displayValue}
        </span>
    );
}
