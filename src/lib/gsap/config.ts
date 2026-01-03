'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Safe plugin registration
let isRegistered = false;

export function registerGsapPlugins() {
    if (typeof window !== 'undefined' && !isRegistered) {
        gsap.registerPlugin(ScrollTrigger);

        // Global defaults for smooth animations
        gsap.defaults({
            ease: 'power3.out',
            duration: 0.8,
        });

        // Configure ScrollTrigger
        ScrollTrigger.defaults({
            toggleActions: 'play none none reverse',
        });

        isRegistered = true;
    }
}

// Custom easing functions for medical/professional feel
export const easings = {
    // Smooth, professional reveal
    reveal: 'power3.out',
    // Quick snap for UI elements
    snap: 'power4.out',
    // Gentle float effect
    float: 'sine.inOut',
    // Bounce for success feedback
    bounce: 'back.out(1.7)',
    // Smooth scrub for scroll-linked
    scrub: 'none',
} as const;

// Animation presets for consistency
export const animations = {
    fadeInUp: {
        from: { opacity: 0, y: 60 },
        to: { opacity: 1, y: 0, duration: 0.8, ease: easings.reveal },
    },
    fadeInLeft: {
        from: { opacity: 0, x: -60 },
        to: { opacity: 1, x: 0, duration: 0.8, ease: easings.reveal },
    },
    fadeInRight: {
        from: { opacity: 0, x: 60 },
        to: { opacity: 1, x: 0, duration: 0.8, ease: easings.reveal },
    },
    scaleIn: {
        from: { opacity: 0, scale: 0.9 },
        to: { opacity: 1, scale: 1, duration: 0.6, ease: easings.snap },
    },
    slideInUp: {
        from: { y: '100%' },
        to: { y: '0%', duration: 0.8, ease: easings.reveal },
    },
} as const;

export { gsap, ScrollTrigger };
