'use client';

import { useRef, useCallback, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Use useLayoutEffect on client, useEffect on server
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * Base GSAP hook with automatic cleanup
 */
export function useGsap(callback: (gsapInstance: typeof gsap) => void | (() => void), deps: unknown[] = []) {
  const contextRef = useRef<gsap.Context | null>(null);

  useIsomorphicLayoutEffect(() => {
    contextRef.current = gsap.context(() => {
      callback(gsap);
    });

    return () => {
      contextRef.current?.revert();
    };
  }, deps);

  return contextRef;
}

/**
 * Hook for scroll-triggered animations
 */
export function useScrollTrigger(
  elementRef: React.RefObject<HTMLElement | null>,
  config: ScrollTrigger.Vars & {
    animation?: gsap.TweenVars;
    from?: gsap.TweenVars;
    to?: gsap.TweenVars;
  },
  deps: unknown[] = []
) {
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!elementRef.current) return;

    const { animation, from, to, ...scrollTriggerConfig } = config;

    // Create timeline for complex animations
    if (from && to) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: elementRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          ...scrollTriggerConfig,
        },
      });

      tl.fromTo(elementRef.current, from, to);
      triggerRef.current = tl.scrollTrigger || null;
    } else if (to) {
      triggerRef.current = ScrollTrigger.create({
        trigger: elementRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...scrollTriggerConfig,
        onEnter: () => {
          gsap.to(elementRef.current, { ...to, duration: 1, ease: 'power3.out' });
        },
      });
    } else {
      triggerRef.current = ScrollTrigger.create({
        trigger: elementRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
        ...scrollTriggerConfig,
      });
    }

    return () => {
      triggerRef.current?.kill();
    };
  }, deps);

  return triggerRef;
}

/**
 * Hook for pinned sections with scroll-controlled animations
 */
export function usePinSection(
  containerRef: React.RefObject<HTMLElement | null>,
  config: {
    pinDuration?: number | string;
    scrub?: boolean | number;
    start?: string;
    end?: string;
    onProgress?: (progress: number) => void;
  } = {},
  deps: unknown[] = []
) {
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const { pinDuration = '+=100%', scrub = 1, start = 'top top', end, onProgress } = config;

    triggerRef.current = ScrollTrigger.create({
      trigger: containerRef.current,
      start,
      end: end || `+=${containerRef.current.offsetHeight}`,
      pin: true,
      scrub,
      onUpdate: (self) => {
        onProgress?.(self.progress);
      },
    });

    return () => {
      triggerRef.current?.kill();
    };
  }, deps);

  return triggerRef;
}

/**
 * Hook for text reveal animations (word by word or character by character)
 */
export function useTextReveal(
  elementRef: React.RefObject<HTMLElement | null>,
  config: {
    type?: 'words' | 'chars';
    stagger?: number;
    duration?: number;
    delay?: number;
    scrollTrigger?: boolean;
    start?: string;
  } = {},
  deps: unknown[] = []
) {
  useIsomorphicLayoutEffect(() => {
    if (!elementRef.current) return;

    const { type = 'words', stagger = 0.03, duration = 0.8, delay = 0, scrollTrigger = true, start = 'top 80%' } = config;

    const element = elementRef.current;
    const text = element.textContent || '';
    
    // Split text
    let parts: string[];
    if (type === 'chars') {
      parts = text.split('');
    } else {
      parts = text.split(' ');
    }

    // Create spans
    element.innerHTML = '';
    parts.forEach((part, i) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.overflow = 'hidden';
      
      const inner = document.createElement('span');
      inner.textContent = type === 'chars' ? part : part + (i < parts.length - 1 ? '\u00A0' : '');
      inner.style.display = 'inline-block';
      inner.style.transform = 'translateY(100%)';
      inner.className = 'split-inner';
      
      span.appendChild(inner);
      element.appendChild(span);
    });

    const inners = element.querySelectorAll('.split-inner');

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
          toggleActions: 'play none none reverse',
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

    return () => {
      element.textContent = text;
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === element) t.kill();
      });
    };
  }, deps);
}

/**
 * Hook for counter animations
 */
export function useCounter(
  elementRef: React.RefObject<HTMLElement | null>,
  config: {
    endValue: number;
    startValue?: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
  },
  deps: unknown[] = []
) {
  const counterRef = useRef({ value: 0 });

  useIsomorphicLayoutEffect(() => {
    if (!elementRef.current) return;

    const { endValue, startValue = 0, duration = 2, prefix = '', suffix = '', decimals = 0 } = config;

    counterRef.current.value = startValue;

    const ctx = gsap.context(() => {
      gsap.to(counterRef.current, {
        value: endValue,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: elementRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          if (elementRef.current) {
            elementRef.current.textContent = prefix + counterRef.current.value.toFixed(decimals) + suffix;
          }
        },
      });
    });

    return () => ctx.revert();
  }, deps);
}

/**
 * Staggered reveal animation for multiple elements
 */
export function useStaggerReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
  config: {
    from?: gsap.TweenVars;
    to?: gsap.TweenVars;
    stagger?: number;
    scrollTrigger?: boolean;
    start?: string;
  } = {},
  deps: unknown[] = []
) {
  useIsomorphicLayoutEffect(() => {
    if (!containerRef.current) return;

    const {
      from = { y: 60, opacity: 0 },
      to = { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      stagger = 0.1,
      scrollTrigger = true,
      start = 'top 80%',
    } = config;

    const elements = containerRef.current.querySelectorAll(selector);
    if (!elements.length) return;

    const ctx = gsap.context(() => {
      if (scrollTrigger) {
        gsap.fromTo(elements, from, {
          ...to,
          stagger,
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            toggleActions: 'play none none reverse',
          },
        });
      } else {
        gsap.fromTo(elements, from, { ...to, stagger });
      }
    });

    return () => ctx.revert();
  }, deps);
}

/**
 * Parallax effect hook
 */
export function useParallax(
  elementRef: React.RefObject<HTMLElement | null>,
  config: {
    speed?: number;
    direction?: 'vertical' | 'horizontal';
  } = {},
  deps: unknown[] = []
) {
  useIsomorphicLayoutEffect(() => {
    if (!elementRef.current) return;

    const { speed = 0.5, direction = 'vertical' } = config;
    const property = direction === 'vertical' ? 'y' : 'x';

    const ctx = gsap.context(() => {
      gsap.to(elementRef.current, {
        [property]: () => -100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: elementRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, deps);
}

/**
 * Refresh ScrollTrigger on demand (useful after dynamic content loads)
 */
export function useScrollTriggerRefresh() {
  return useCallback(() => {
    ScrollTrigger.refresh();
  }, []);
}
