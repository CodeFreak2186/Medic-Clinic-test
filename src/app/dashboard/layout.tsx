'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';

const sidebarLinks = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="9" rx="1" />
                <rect x="14" y="3" width="7" height="5" rx="1" />
                <rect x="14" y="12" width="7" height="9" rx="1" />
                <rect x="3" y="16" width="7" height="5" rx="1" />
            </svg>
        ),
    },
    {
        label: 'Appointments',
        href: '/dashboard/appointments',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
        ),
    },
    {
        label: 'Patients',
        href: '/dashboard/patients',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        label: 'Settings',
        href: '/dashboard/settings',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
        ),
    },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const sidebarRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsapPlugins();

        // Animate sidebar links
        if (sidebarRef.current) {
            gsap.fromTo(
                sidebarRef.current.querySelectorAll('.sidebar-link'),
                { x: -20, opacity: 0 },
                { x: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power3.out', delay: 0.2 }
            );
        }
    }, []);

    // Animate page content on route change
    useEffect(() => {
        if (contentRef.current) {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
            );
        }
    }, [pathname]);

    return (
        <div className="dashboard-layout">
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                style={{
                    position: 'fixed',
                    top: 'var(--space-4)',
                    left: 'var(--space-4)',
                    zIndex: 1001,
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    cursor: 'pointer',
                    display: 'none',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                }}
                className="mobile-menu-toggle"
                aria-label="Toggle sidebar"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {isSidebarOpen ? (
                        <>
                            <path d="M6 6L18 18" />
                            <path d="M6 18L18 6" />
                        </>
                    ) : (
                        <>
                            <path d="M4 6H20" />
                            <path d="M4 12H20" />
                            <path d="M4 18H20" />
                        </>
                    )}
                </svg>
            </button>

            {/* Sidebar */}
            <aside
                ref={sidebarRef}
                className={`sidebar ${isSidebarOpen ? 'open' : ''}`}
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {/* Logo */}
                <Link
                    href="/"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: 'var(--space-8)',
                        textDecoration: 'none',
                    }}
                >
                    <div
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: 'var(--radius-lg)',
                            background: 'var(--primary)',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 4v16M4 12h16" />
                        </svg>
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--foreground)' }}>MediCare</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Doctor Dashboard</div>
                    </div>
                </Link>

                {/* Navigation */}
                <nav style={{ flex: 1 }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {sidebarLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <li key={link.href} style={{ marginBottom: 'var(--space-2)' }}>
                                    <Link
                                        href={link.href}
                                        className="sidebar-link"
                                        onClick={() => setIsSidebarOpen(false)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-3)',
                                            padding: 'var(--space-3) var(--space-4)',
                                            borderRadius: 'var(--radius-lg)',
                                            textDecoration: 'none',
                                            color: isActive ? 'var(--primary)' : 'var(--neutral-600)',
                                            background: isActive ? 'var(--accent)' : 'transparent',
                                            fontWeight: isActive ? 600 : 500,
                                            fontSize: '0.9375rem',
                                            transition: 'all 0.2s',
                                        }}
                                    >
                                        {link.icon}
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* User Info */}
                <div
                    style={{
                        padding: 'var(--space-4)',
                        borderTop: '1px solid var(--card-border)',
                        marginTop: 'auto',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                        <div
                            style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: 'var(--radius-full)',
                                background: 'var(--medical-blue-100)',
                                color: 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 600,
                            }}
                        >
                            DS
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>Dr. Sharma</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>General Physician</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.5)',
                        zIndex: 998,
                        display: 'none',
                    }}
                    className="sidebar-overlay"
                />
            )}

            {/* Main Content */}
            <div ref={contentRef} className="main-content">
                {children}
            </div>

            <style jsx global>{`
        @media (max-width: 768px) {
          .mobile-menu-toggle {
            display: flex !important;
          }
          .sidebar-overlay {
            display: block !important;
          }
          .sidebar {
            z-index: 999;
          }
          .sidebar.open {
            transform: translateX(0) !important;
          }
        }
      `}</style>
        </div>
    );
}
