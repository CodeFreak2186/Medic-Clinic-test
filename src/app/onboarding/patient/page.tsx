'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { FloatingShapes, MagneticButton } from '@/components/motion';

interface PatientFormData {
    // Personal
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    // Medical
    bloodGroup: string;
    allergies: string;
    chronicConditions: string;
    currentMedications: string;
    // Emergency Contact
    emergencyContactName: string;
    emergencyContactPhone: string;
    emergencyContactRelation: string;
}

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];

export default function PatientOnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const formRef = useRef<HTMLDivElement>(null);

    const [formData, setFormData] = useState<PatientFormData>({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        allergies: '',
        chronicConditions: '',
        currentMedications: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelation: '',
    });

    useEffect(() => {
        registerGsapPlugins();
    }, []);

    useEffect(() => {
        // Animate form step transition
        if (formRef.current) {
            gsap.fromTo(
                formRef.current,
                { opacity: 0, x: 30 },
                { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
            );
        }
    }, [step]);

    const updateField = (field: keyof PatientFormData, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Store in memory (in production, save to database)
        console.log('Patient data:', formData);

        // Redirect to appointment booking
        router.push('/appointment');
    };

    const steps = [
        { number: 1, title: 'Personal' },
        { number: 2, title: 'Medical' },
        { number: 3, title: 'Emergency' },
    ];

    return (
        <div className="onboarding-container" style={{ alignItems: 'flex-start', paddingTop: 'var(--space-16)' }}>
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
                    }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 4v16M4 12h16" />
                    </svg>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--foreground)' }}>MediCare</span>
            </Link>

            <div className="onboarding-card" style={{ maxWidth: '550px' }}>
                {/* Progress Steps */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
                    {steps.map((s, i) => (
                        <div
                            key={s.number}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-2)',
                                flex: 1,
                            }}
                        >
                            <div
                                style={{
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: 'var(--radius-full)',
                                    background: step >= s.number ? 'var(--primary)' : 'var(--neutral-100)',
                                    color: step >= s.number ? 'white' : 'var(--muted)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    transition: 'all 0.3s',
                                }}
                            >
                                {step > s.number ? (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                ) : (
                                    s.number
                                )}
                            </div>
                            <span
                                style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 500,
                                    color: step >= s.number ? 'var(--foreground)' : 'var(--muted)',
                                }}
                            >
                                {s.title}
                            </span>
                            {i < steps.length - 1 && (
                                <div
                                    style={{
                                        flex: 1,
                                        height: '2px',
                                        background: step > s.number ? 'var(--primary)' : 'var(--neutral-200)',
                                        margin: '0 var(--space-2)',
                                        transition: 'all 0.3s',
                                    }}
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div ref={formRef}>
                    {/* Step 1: Personal Details */}
                    {step === 1 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Personal Details</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                Let&apos;s start with some basic information
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Full Name *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="John Doe"
                                        value={formData.fullName}
                                        onChange={(e) => updateField('fullName', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Email Address *</label>
                                    <input
                                        type="email"
                                        className="input"
                                        placeholder="john@example.com"
                                        value={formData.email}
                                        onChange={(e) => updateField('email', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="input"
                                        placeholder="+91 98765 43210"
                                        value={formData.phone}
                                        onChange={(e) => updateField('phone', e.target.value)}
                                    />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                                    <div>
                                        <label className="input-label">Date of Birth *</label>
                                        <input
                                            type="date"
                                            className="input"
                                            value={formData.dateOfBirth}
                                            onChange={(e) => updateField('dateOfBirth', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="input-label">Gender *</label>
                                        <select
                                            className="input"
                                            value={formData.gender}
                                            onChange={(e) => updateField('gender', e.target.value)}
                                        >
                                            <option value="">Select</option>
                                            {genderOptions.map((g) => (
                                                <option key={g} value={g}>{g}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Medical History */}
                    {step === 2 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Medical Information</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                This helps doctors provide better care (optional)
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Blood Group</label>
                                    <select
                                        className="input"
                                        value={formData.bloodGroup}
                                        onChange={(e) => updateField('bloodGroup', e.target.value)}
                                    >
                                        <option value="">Select blood group</option>
                                        {bloodGroups.map((bg) => (
                                            <option key={bg} value={bg}>{bg}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="input-label">Known Allergies</label>
                                    <textarea
                                        className="input"
                                        placeholder="e.g., Penicillin, Peanuts, Dust..."
                                        rows={2}
                                        value={formData.allergies}
                                        onChange={(e) => updateField('allergies', e.target.value)}
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Chronic Conditions</label>
                                    <textarea
                                        className="input"
                                        placeholder="e.g., Diabetes, Hypertension..."
                                        rows={2}
                                        value={formData.chronicConditions}
                                        onChange={(e) => updateField('chronicConditions', e.target.value)}
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Current Medications</label>
                                    <textarea
                                        className="input"
                                        placeholder="List any medications you're currently taking..."
                                        rows={2}
                                        value={formData.currentMedications}
                                        onChange={(e) => updateField('currentMedications', e.target.value)}
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Emergency Contact */}
                    {step === 3 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Emergency Contact</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                Someone we can reach in case of emergency
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Contact Name *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="Jane Doe"
                                        value={formData.emergencyContactName}
                                        onChange={(e) => updateField('emergencyContactName', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Contact Phone *</label>
                                    <input
                                        type="tel"
                                        className="input"
                                        placeholder="+91 98765 43211"
                                        value={formData.emergencyContactPhone}
                                        onChange={(e) => updateField('emergencyContactPhone', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Relationship *</label>
                                    <select
                                        className="input"
                                        value={formData.emergencyContactRelation}
                                        onChange={(e) => updateField('emergencyContactRelation', e.target.value)}
                                    >
                                        <option value="">Select relationship</option>
                                        <option value="Spouse">Spouse</option>
                                        <option value="Parent">Parent</option>
                                        <option value="Child">Child</option>
                                        <option value="Sibling">Sibling</option>
                                        <option value="Friend">Friend</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            {/* Quick Summary */}
                            <div
                                style={{
                                    marginTop: 'var(--space-6)',
                                    padding: 'var(--space-4)',
                                    background: 'var(--accent)',
                                    borderRadius: 'var(--radius-lg)',
                                    border: '1px solid rgba(10, 125, 255, 0.1)',
                                }}
                            >
                                <h4 style={{ fontSize: '0.875rem', marginBottom: 'var(--space-2)', color: 'var(--primary)' }}>
                                    Profile Summary
                                </h4>
                                <div style={{ fontSize: '0.8125rem', color: 'var(--neutral-600)' }}>
                                    <p style={{ margin: '0.25rem 0' }}>👤 {formData.fullName || 'Not provided'}</p>
                                    <p style={{ margin: '0.25rem 0' }}>📧 {formData.email || 'Not provided'}</p>
                                    <p style={{ margin: '0.25rem 0' }}>🩸 Blood Group: {formData.bloodGroup || 'Not provided'}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Navigation Buttons */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginTop: 'var(--space-8)',
                        gap: 'var(--space-4)',
                    }}
                >
                    {step > 1 ? (
                        <button
                            onClick={() => setStep(step - 1)}
                            className="btn btn-secondary"
                            style={{ flex: 1 }}
                        >
                            Back
                        </button>
                    ) : (
                        <Link href="/onboarding" className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>
                            Back
                        </Link>
                    )}

                    {step < 3 ? (
                        <MagneticButton
                            onClick={() => setStep(step + 1)}
                            className="btn btn-primary"
                            style={{ flex: 1 }}
                        >
                            Continue
                        </MagneticButton>
                    ) : (
                        <MagneticButton
                            onClick={handleSubmit}
                            className="btn btn-primary"
                            style={{ flex: 1, opacity: isLoading ? 0.7 : 1 }}
                        >
                            {isLoading ? (
                                <>
                                    <div className="loader-spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Complete & Book
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </>
                            )}
                        </MagneticButton>
                    )}
                </div>
            </div>
        </div>
    );
}
