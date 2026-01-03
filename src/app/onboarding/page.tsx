'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { FloatingShapes, MagneticButton } from '@/components/motion';

export default function OnboardingPage() {
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<'doctor' | 'patient' | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsapPlugins();

        // Entrance animation
        if (containerRef.current && cardsRef.current) {
            const tl = gsap.timeline();

            tl.fromTo(
                containerRef.current.querySelector('.onboarding-header'),
                { y: -50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
            );

            tl.fromTo(
                cardsRef.current.querySelectorAll('.role-card'),
                { y: 60, opacity: 0, rotateY: -15 },
                { y: 0, opacity: 1, rotateY: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out' },
                '-=0.4'
            );
        }
    }, []);

    const handleContinue = () => {
        if (selectedRole === 'doctor') {
            router.push('/onboarding/doctor');
        } else if (selectedRole === 'patient') {
            router.push('/onboarding/patient');
        }
    };

    return (
        <div ref={containerRef} className="onboarding-container">
            <FloatingShapes variant="minimal" />

            {/* Logo */}
            <Link
                href="/"
                style={{
                    position: 'absolute',
                    top: 'var(--space-6)',
                    left: 'var(--space-6)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    textDecoration: 'none',
                    zIndex: 10,
                }}
            >
                <div
                    style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, var(--primary), var(--medical-blue-700))',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 14px rgba(0, 98, 214, 0.3)',
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 4v16M4 12h16" />
                    </svg>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--foreground)' }}>
                    MediCare
                </span>
            </Link>

            <div className="onboarding-card" style={{ maxWidth: '600px', textAlign: 'center' }}>
                <div className="onboarding-header">
                    <h1 style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>
                        Welcome to MediCare
                    </h1>
                    <p style={{ color: 'var(--muted)', fontSize: '1rem' }}>
                        Tell us who you are so we can personalize your experience
                    </p>
                </div>

                <div
                    ref={cardsRef}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 'var(--space-4)',
                        marginTop: 'var(--space-8)',
                        marginBottom: 'var(--space-8)',
                    }}
                >
                    {/* Doctor Card */}
                    <div
                        className={`role-card ${selectedRole === 'doctor' ? 'selected' : ''}`}
                        onClick={() => setSelectedRole('doctor')}
                        style={{
                            padding: 'var(--space-6)',
                            border: selectedRole === 'doctor' ? '2px solid var(--primary)' : '2px solid rgba(0, 0, 0, 0.06)',
                            borderRadius: 'var(--radius-xl)',
                            cursor: 'pointer',
                            background: selectedRole === 'doctor' ? 'var(--accent)' : 'white',
                            transition: 'all 0.3s var(--ease-out-quart)',
                            transform: selectedRole === 'doctor' ? 'scale(1.02)' : 'scale(1)',
                        }}
                    >
                        <div className="role-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M12 11a4 4 0 100-8 4 4 0 000 8zM6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
                                <path d="M15 11h3m-1.5-1.5v3" />
                            </svg>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-2)' }}>I'm a Doctor</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted)', margin: 0 }}>
                            Set up your clinic profile, manage appointments, and connect with patients
                        </p>
                    </div>

                    {/* Patient Card */}
                    <div
                        className={`role-card ${selectedRole === 'patient' ? 'selected' : ''}`}
                        onClick={() => setSelectedRole('patient')}
                        style={{
                            padding: 'var(--space-6)',
                            border: selectedRole === 'patient' ? '2px solid var(--primary)' : '2px solid rgba(0, 0, 0, 0.06)',
                            borderRadius: 'var(--radius-xl)',
                            cursor: 'pointer',
                            background: selectedRole === 'patient' ? 'var(--accent)' : 'white',
                            transition: 'all 0.3s var(--ease-out-quart)',
                            transform: selectedRole === 'patient' ? 'scale(1.02)' : 'scale(1)',
                        }}
                    >
                        <div className="role-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-2)' }}>I'm a Patient</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--muted)', margin: 0 }}>
                            Book appointments, find specialists, and manage your health records
                        </p>
                    </div>
                </div>

                <MagneticButton
                    onClick={handleContinue}
                    className="btn btn-primary btn-large"
                    style={{
                        width: '100%',
                        opacity: selectedRole ? 1 : 0.5,
                        pointerEvents: selectedRole ? 'auto' : 'none',
                    }}
                >
                    Continue
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </MagneticButton>

                <p style={{ marginTop: 'var(--space-6)', fontSize: '0.875rem', color: 'var(--muted)' }}>
                    Already have an account?{' '}
                    <Link href="/auth/login" style={{ color: 'var(--primary)', fontWeight: 500, textDecoration: 'none' }}>
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
