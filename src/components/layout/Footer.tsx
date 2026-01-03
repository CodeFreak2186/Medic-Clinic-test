import Link from 'next/link';

const footerLinks = {
    services: [
        { label: 'General Consultation', href: '#' },
        { label: 'Health Checkup', href: '#' },
        { label: 'Specialist Care', href: '#' },
        { label: 'Emergency Services', href: '#' },
    ],
    company: [
        { label: 'About Us', href: '#about' },
        { label: 'Our Team', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#contact' },
    ],
    legal: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Cookie Policy', href: '#' },
    ],
};

export default function Footer() {
    return (
        <footer
            style={{
                background: 'var(--neutral-900)',
                color: 'var(--neutral-300)',
                padding: 'var(--space-16) var(--space-6)',
            }}
        >
            <div
                style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 'var(--space-12)',
                }}
            >
                {/* Brand */}
                <div>
                    <Link
                        href="/"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: 'white',
                            textDecoration: 'none',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect
                                x="4"
                                y="4"
                                width="24"
                                height="24"
                                rx="6"
                                fill="currentColor"
                                fillOpacity="0.2"
                            />
                            <path
                                d="M16 8V24M8 16H24"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        </svg>
                        MediCare
                    </Link>
                    <p style={{ fontSize: '0.875rem', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                        Your trusted partner in healthcare. Providing quality medical services
                        with compassion and expertise.
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                        {/* Social Links */}
                        {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                            <a
                                key={social}
                                href={`#${social}`}
                                style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: 'var(--radius-full)',
                                    background: 'var(--neutral-800)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--neutral-400)',
                                    transition: 'all 0.3s',
                                }}
                                aria-label={social}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <circle cx="12" cy="12" r="10" fillOpacity="0.3" />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Services */}
                <div>
                    <h4
                        style={{
                            color: 'white',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        Services
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {footerLinks.services.map((link) => (
                            <li key={link.label} style={{ marginBottom: 'var(--space-2)' }}>
                                <Link
                                    href={link.href}
                                    style={{
                                        color: 'var(--neutral-400)',
                                        textDecoration: 'none',
                                        fontSize: '0.875rem',
                                        transition: 'color 0.2s',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h4
                        style={{
                            color: 'white',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        Company
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {footerLinks.company.map((link) => (
                            <li key={link.label} style={{ marginBottom: 'var(--space-2)' }}>
                                <Link
                                    href={link.href}
                                    style={{
                                        color: 'var(--neutral-400)',
                                        textDecoration: 'none',
                                        fontSize: '0.875rem',
                                        transition: 'color 0.2s',
                                    }}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4
                        style={{
                            color: 'white',
                            fontSize: '0.875rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        Contact Us
                    </h4>
                    <div style={{ fontSize: '0.875rem' }}>
                        <p style={{ marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0, marginTop: '2px' }}>
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            123 Medical Plaza, Sector 15<br />Mumbai, Maharashtra 400001
                        </p>
                        <p style={{ marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                            </svg>
                            +91 98765 43210
                        </p>
                        <p style={{ marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            contact@medicare.in
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div
                style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    marginTop: 'var(--space-12)',
                    paddingTop: 'var(--space-6)',
                    borderTop: '1px solid var(--neutral-800)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 'var(--space-4)',
                    fontSize: '0.875rem',
                }}
            >
                <p>© 2025 MediCare. All rights reserved.</p>
                <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                    {footerLinks.legal.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            style={{
                                color: 'var(--neutral-400)',
                                textDecoration: 'none',
                                transition: 'color 0.2s',
                            }}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
