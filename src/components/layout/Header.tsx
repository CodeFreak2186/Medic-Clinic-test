'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { MagneticButton } from '@/components/motion';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
    { label: 'Dashboard', href: '/dashboard' },
];

export default function Header() {
    const pathname = usePathname();
    const headerRef = useRef<HTMLElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        registerGsapPlugins();

        // Animate header entrance
        if (headerRef.current) {
            gsap.fromTo(
                headerRef.current,
                { y: -100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
            );
        }

        // Handle scroll
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <>
            <header
                ref={headerRef}
                className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}
            >
                <div className="nav-inner">
                    {/* Logo */}
                    <Link href="/" className="nav-logo">
                        <div
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: 'var(--radius-lg)',
                                background: 'linear-gradient(135deg, var(--primary), var(--medical-blue-700))',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 14px rgba(0, 98, 214, 0.2)',
                            }}
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M12 4v16M4 12h16" />
                            </svg>
                        </div>
                        <span>MediCare</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
                        <ul className="nav-links">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="nav-link"
                                        style={{
                                            color: pathname === link.href ? 'var(--primary)' : undefined,
                                        }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* CTA Buttons */}
                        <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                            <Link
                                href="/onboarding"
                                className="btn btn-secondary"
                                style={{
                                    padding: '0.5rem 1rem',
                                    fontSize: '0.875rem',
                                    display: 'none',
                                }}
                                id="get-started-btn"
                            >
                                Get Started
                            </Link>
                            <MagneticButton href="/appointment" className="btn btn-primary" style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem' }}>
                                Book Appointment
                            </MagneticButton>
                        </div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{
                            display: 'none',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '44px',
                            height: '44px',
                            borderRadius: 'var(--radius-md)',
                            border: 'none',
                            background: isMobileMenuOpen ? 'var(--accent)' : 'transparent',
                            cursor: 'pointer',
                            color: 'var(--foreground)',
                        }}
                        className="mobile-menu-btn"
                        aria-label="Toggle menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            {isMobileMenuOpen ? (
                                <>
                                    <path d="M6 6L18 18" />
                                    <path d="M6 18L18 6" />
                                </>
                            ) : (
                                <>
                                    <path d="M4 6h16" />
                                    <path d="M4 12h16" />
                                    <path d="M4 18h16" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 998,
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Mobile Menu */}
            <div
                style={{
                    position: 'fixed',
                    top: '72px',
                    left: 'var(--space-4)',
                    right: 'var(--space-4)',
                    background: 'white',
                    borderRadius: 'var(--radius-xl)',
                    boxShadow: 'var(--shadow-xl)',
                    padding: 'var(--space-6)',
                    zIndex: 999,
                    transform: isMobileMenuOpen ? 'translateY(0) scale(1)' : 'translateY(-20px) scale(0.95)',
                    opacity: isMobileMenuOpen ? 1 : 0,
                    pointerEvents: isMobileMenuOpen ? 'auto' : 'none',
                    transition: 'all 0.3s var(--ease-out-quart)',
                }}
                className="mobile-menu"
            >
                <nav>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        display: 'block',
                                        padding: 'var(--space-3) 0',
                                        color: pathname === link.href ? 'var(--primary)' : 'var(--foreground)',
                                        fontWeight: 500,
                                        textDecoration: 'none',
                                        borderBottom: '1px solid var(--neutral-100)',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div style={{ marginTop: 'var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        <Link href="/onboarding" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                            Get Started
                        </Link>
                        <Link href="/appointment" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Book Appointment
                        </Link>
                    </div>
                </nav>
            </div>

            <style jsx global>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-inner > nav > div { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          #get-started-btn { display: none !important; }
        }
        @media (min-width: 769px) {
          #get-started-btn { display: inline-flex !important; }
        }
      `}</style>
        </>
    );
}
