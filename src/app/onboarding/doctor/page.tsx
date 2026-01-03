'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { FloatingShapes, MagneticButton } from '@/components/motion';

interface DoctorFormData {
    // Personal
    fullName: string;
    email: string;
    phone: string;
    profilePhoto: string;
    // Professional
    specialization: string;
    qualification: string;
    experience: string;
    registrationNumber: string;
    // Clinic
    clinicName: string;
    clinicAddress: string;
    clinicCity: string;
    clinicPhone: string;
    // Availability
    consultationFee: string;
    workingDays: string[];
    workingHoursStart: string;
    workingHoursEnd: string;
    slotDuration: string;
}

const specializations = [
    'General Physician',
    'Cardiologist',
    'Dermatologist',
    'Neurologist',
    'Orthopedic',
    'Pediatrician',
    'Psychiatrist',
    'Gynecologist',
    'ENT Specialist',
    'Ophthalmologist',
    'Other',
];

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function DoctorOnboardingPage() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const formRef = useRef<HTMLDivElement>(null);

    const [formData, setFormData] = useState<DoctorFormData>({
        fullName: '',
        email: '',
        phone: '',
        profilePhoto: '',
        specialization: '',
        qualification: '',
        experience: '',
        registrationNumber: '',
        clinicName: '',
        clinicAddress: '',
        clinicCity: '',
        clinicPhone: '',
        consultationFee: '',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        workingHoursStart: '09:00',
        workingHoursEnd: '18:00',
        slotDuration: '30',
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

    const updateField = (field: keyof DoctorFormData, value: string | string[]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const toggleDay = (day: string) => {
        setFormData((prev) => ({
            ...prev,
            workingDays: prev.workingDays.includes(day)
                ? prev.workingDays.filter((d) => d !== day)
                : [...prev.workingDays, day],
        }));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Store in memory (in production, save to database)
        console.log('Doctor data:', formData);

        // Redirect to dashboard
        router.push('/dashboard');
    };

    const steps = [
        { number: 1, title: 'Personal' },
        { number: 2, title: 'Professional' },
        { number: 3, title: 'Clinic' },
        { number: 4, title: 'Availability' },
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
                                    display: i < steps.length - 1 ? 'none' : 'block',
                                }}
                                className="step-label"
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
                                Tell us about yourself
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Full Name *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="Dr. John Doe"
                                        value={formData.fullName}
                                        onChange={(e) => updateField('fullName', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Email Address *</label>
                                    <input
                                        type="email"
                                        className="input"
                                        placeholder="doctor@example.com"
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
                            </div>
                        </div>
                    )}

                    {/* Step 2: Professional Details */}
                    {step === 2 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Professional Details</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                Your medical qualifications and expertise
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Specialization *</label>
                                    <select
                                        className="input"
                                        value={formData.specialization}
                                        onChange={(e) => updateField('specialization', e.target.value)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <option value="">Select specialization</option>
                                        {specializations.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="input-label">Qualification *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="MBBS, MD, DM..."
                                        value={formData.qualification}
                                        onChange={(e) => updateField('qualification', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Years of Experience *</label>
                                    <input
                                        type="number"
                                        className="input"
                                        placeholder="10"
                                        min="0"
                                        value={formData.experience}
                                        onChange={(e) => updateField('experience', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Medical Registration Number *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="MCI/12345"
                                        value={formData.registrationNumber}
                                        onChange={(e) => updateField('registrationNumber', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Clinic Details */}
                    {step === 3 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Clinic Details</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                Where patients will visit you
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Clinic Name *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="HealthCare Plus Clinic"
                                        value={formData.clinicName}
                                        onChange={(e) => updateField('clinicName', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Clinic Address *</label>
                                    <textarea
                                        className="input"
                                        placeholder="123 Medical Plaza, Sector 15..."
                                        rows={3}
                                        value={formData.clinicAddress}
                                        onChange={(e) => updateField('clinicAddress', e.target.value)}
                                        style={{ resize: 'vertical' }}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">City *</label>
                                    <input
                                        type="text"
                                        className="input"
                                        placeholder="Mumbai"
                                        value={formData.clinicCity}
                                        onChange={(e) => updateField('clinicCity', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="input-label">Clinic Phone</label>
                                    <input
                                        type="tel"
                                        className="input"
                                        placeholder="+91 22 1234 5678"
                                        value={formData.clinicPhone}
                                        onChange={(e) => updateField('clinicPhone', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Availability */}
                    {step === 4 && (
                        <div>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-2)' }}>Availability</h2>
                            <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                Set your consultation hours and fees
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                <div>
                                    <label className="input-label">Consultation Fee (₹) *</label>
                                    <input
                                        type="number"
                                        className="input"
                                        placeholder="500"
                                        min="0"
                                        value={formData.consultationFee}
                                        onChange={(e) => updateField('consultationFee', e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="input-label" style={{ marginBottom: 'var(--space-3)' }}>Working Days</label>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                                        {weekDays.map((day) => (
                                            <button
                                                key={day}
                                                type="button"
                                                onClick={() => toggleDay(day)}
                                                style={{
                                                    padding: 'var(--space-2) var(--space-3)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: 'none',
                                                    background: formData.workingDays.includes(day) ? 'var(--primary)' : 'var(--neutral-100)',
                                                    color: formData.workingDays.includes(day) ? 'white' : 'var(--neutral-600)',
                                                    fontSize: '0.8125rem',
                                                    fontWeight: 500,
                                                    cursor: 'pointer',
                                                    transition: 'all 0.2s',
                                                }}
                                            >
                                                {day.slice(0, 3)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                                    <div>
                                        <label className="input-label">Start Time</label>
                                        <input
                                            type="time"
                                            className="input"
                                            value={formData.workingHoursStart}
                                            onChange={(e) => updateField('workingHoursStart', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="input-label">End Time</label>
                                        <input
                                            type="time"
                                            className="input"
                                            value={formData.workingHoursEnd}
                                            onChange={(e) => updateField('workingHoursEnd', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="input-label">Slot Duration (minutes)</label>
                                    <select
                                        className="input"
                                        value={formData.slotDuration}
                                        onChange={(e) => updateField('slotDuration', e.target.value)}
                                    >
                                        <option value="15">15 minutes</option>
                                        <option value="30">30 minutes</option>
                                        <option value="45">45 minutes</option>
                                        <option value="60">60 minutes</option>
                                    </select>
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

                    {step < 4 ? (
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
                                'Complete Setup'
                            )}
                        </MagneticButton>
                    )}
                </div>
            </div>

            <style jsx>{`
        @media (min-width: 640px) {
          .step-label { display: block !important; }
        }
      `}</style>
        </div>
    );
}
