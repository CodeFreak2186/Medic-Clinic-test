'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { Header, Footer } from '@/components/layout';
import { ScrollProgress } from '@/components/motion';
import { getAvailableSlotsAction, createAppointmentAction } from './actions';

// Step data
const steps = [
    { id: 1, title: 'Select Date', icon: '📅' },
    { id: 2, title: 'Choose Time', icon: '🕐' },
    { id: 3, title: 'Your Details', icon: '👤' },
    { id: 4, title: 'Confirmation', icon: '✓' },
];

export default function AppointmentPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [slots, setSlots] = useState<{ time: string; available: boolean }[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [bookingComplete, setBookingComplete] = useState(false);
    const [appointmentId, setAppointmentId] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        reason: '',
    });

    const stepContainerRef = useRef<HTMLDivElement>(null);
    const successRef = useRef<HTMLDivElement>(null);

    // Generate next 30 days for date selection
    const availableDates = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);
        return date;
    }).filter(date => date.getDay() !== 0); // Exclude Sundays

    useEffect(() => {
        registerGsapPlugins();
    }, []);

    // Animate step transitions
    useEffect(() => {
        if (stepContainerRef.current) {
            gsap.fromTo(
                stepContainerRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
            );
        }
    }, [currentStep]);

    // Animate success screen
    useEffect(() => {
        if (bookingComplete && successRef.current) {
            gsap.fromTo(
                successRef.current.children,
                { opacity: 0, y: 40, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' }
            );
        }
    }, [bookingComplete]);

    // Fetch slots when date is selected
    useEffect(() => {
        if (selectedDate) {
            setLoading(true);
            getAvailableSlotsAction(selectedDate)
                .then((res) => {
                    if (res.success && res.data) {
                        setSlots(res.data);
                    }
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [selectedDate]);

    const handleDateSelect = (date: Date) => {
        const dateStr = date.toISOString().split('T')[0];
        setSelectedDate(dateStr);
        setSelectedTime('');
        setCurrentStep(2);
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        setCurrentStep(3);
    };

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await createAppointmentAction({
                date: selectedDate,
                time: selectedTime,
                ...formData,
            });

            if (result.success && result.data) {
                setAppointmentId(result.data.appointmentId);
                setBookingComplete(true);
                setCurrentStep(4);
            } else {
                setError(result.error || 'Failed to book appointment');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat('en-IN', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
        }).format(date);
    };

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
    };

    return (
        <>
            <ScrollProgress />
            <Header />

            <main style={{ paddingTop: '100px', minHeight: '100vh', background: 'var(--background)' }}>
                <div
                    style={{
                        maxWidth: '800px',
                        margin: '0 auto',
                        padding: 'var(--space-8) var(--space-6)',
                    }}
                >
                    {/* Page Title */}
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
                        <h1 style={{ marginBottom: 'var(--space-2)' }}>Book Your Appointment</h1>
                        <p style={{ color: 'var(--muted)' }}>
                            Schedule a visit with our expert doctors in just a few steps.
                        </p>
                    </div>

                    {/* Progress Steps */}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 'var(--space-2)',
                            marginBottom: 'var(--space-8)',
                        }}
                    >
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--space-2)',
                                }}
                            >
                                <div
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: 'var(--radius-full)',
                                        background: currentStep >= step.id ? 'var(--primary)' : 'var(--card-border)',
                                        color: currentStep >= step.id ? 'white' : 'var(--muted)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 600,
                                        fontSize: '0.875rem',
                                        transition: 'all 0.3s',
                                    }}
                                >
                                    {currentStep > step.id ? '✓' : step.id}
                                </div>
                                <span
                                    style={{
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                        color: currentStep >= step.id ? 'var(--foreground)' : 'var(--muted)',
                                        display: index < steps.length - 1 ? 'none' : 'block',
                                    }}
                                    className="hidden sm:block"
                                >
                                    {step.title}
                                </span>
                                {index < steps.length - 1 && (
                                    <div
                                        style={{
                                            width: '40px',
                                            height: '2px',
                                            background: currentStep > step.id ? 'var(--primary)' : 'var(--card-border)',
                                            transition: 'all 0.3s',
                                        }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Step Content */}
                    <div
                        ref={stepContainerRef}
                        className="card"
                        style={{ padding: 'var(--space-8)' }}
                    >
                        {/* Step 1: Date Selection */}
                        {currentStep === 1 && (
                            <div>
                                <h3 style={{ marginBottom: 'var(--space-4)' }}>Select a Date</h3>
                                <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                    Choose your preferred appointment date. We are available Monday to Saturday.
                                </p>
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                                        gap: 'var(--space-3)',
                                    }}
                                >
                                    {availableDates.map((date) => {
                                        const dateStr = date.toISOString().split('T')[0];
                                        const isSelected = selectedDate === dateStr;
                                        const isToday = date.toDateString() === new Date().toDateString();

                                        return (
                                            <button
                                                key={dateStr}
                                                onClick={() => handleDateSelect(date)}
                                                style={{
                                                    padding: 'var(--space-4)',
                                                    borderRadius: 'var(--radius-lg)',
                                                    border: isSelected ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                                                    background: isSelected ? 'var(--accent)' : 'var(--card-bg)',
                                                    cursor: 'pointer',
                                                    textAlign: 'center',
                                                    transition: 'all 0.2s',
                                                }}
                                            >
                                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>
                                                    {isToday ? 'Today' : formatDate(date).split(' ')[0]}
                                                </div>
                                                <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                                                    {date.getDate()}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                    {formatDate(date).split(' ')[2]}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Time Selection */}
                        {currentStep === 2 && (
                            <div>
                                <button
                                    onClick={() => setCurrentStep(1)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        color: 'var(--primary)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        marginBottom: 'var(--space-4)',
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                    }}
                                >
                                    ← Back to Date Selection
                                </button>
                                <h3 style={{ marginBottom: 'var(--space-2)' }}>Choose a Time Slot</h3>
                                <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                    Available slots for {new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
                                </p>

                                {loading ? (
                                    <div style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
                                        <div className="loader-spinner" style={{ margin: '0 auto' }} />
                                        <p style={{ marginTop: 'var(--space-4)', color: 'var(--muted)' }}>Loading available slots...</p>
                                    </div>
                                ) : (
                                    <>
                                        {/* Morning Slots */}
                                        <div style={{ marginBottom: 'var(--space-6)' }}>
                                            <h4 style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: 'var(--space-3)' }}>
                                                Morning
                                            </h4>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                                                {slots.filter(s => parseInt(s.time) < 12).map((slot) => (
                                                    <button
                                                        key={slot.time}
                                                        onClick={() => slot.available && handleTimeSelect(slot.time)}
                                                        disabled={!slot.available}
                                                        style={{
                                                            padding: 'var(--space-2) var(--space-4)',
                                                            borderRadius: 'var(--radius-md)',
                                                            border: selectedTime === slot.time ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                                                            background: !slot.available ? 'var(--neutral-100)' : selectedTime === slot.time ? 'var(--accent)' : 'var(--card-bg)',
                                                            color: !slot.available ? 'var(--neutral-400)' : 'var(--foreground)',
                                                            cursor: slot.available ? 'pointer' : 'not-allowed',
                                                            fontSize: '0.875rem',
                                                            fontWeight: 500,
                                                            textDecoration: !slot.available ? 'line-through' : 'none',
                                                            transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        {formatTime(slot.time)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Afternoon Slots */}
                                        <div style={{ marginBottom: 'var(--space-6)' }}>
                                            <h4 style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: 'var(--space-3)' }}>
                                                Afternoon
                                            </h4>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                                                {slots.filter(s => parseInt(s.time) >= 12 && parseInt(s.time) < 17).map((slot) => (
                                                    <button
                                                        key={slot.time}
                                                        onClick={() => slot.available && handleTimeSelect(slot.time)}
                                                        disabled={!slot.available}
                                                        style={{
                                                            padding: 'var(--space-2) var(--space-4)',
                                                            borderRadius: 'var(--radius-md)',
                                                            border: selectedTime === slot.time ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                                                            background: !slot.available ? 'var(--neutral-100)' : selectedTime === slot.time ? 'var(--accent)' : 'var(--card-bg)',
                                                            color: !slot.available ? 'var(--neutral-400)' : 'var(--foreground)',
                                                            cursor: slot.available ? 'pointer' : 'not-allowed',
                                                            fontSize: '0.875rem',
                                                            fontWeight: 500,
                                                            textDecoration: !slot.available ? 'line-through' : 'none',
                                                            transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        {formatTime(slot.time)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Evening Slots */}
                                        <div>
                                            <h4 style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: 'var(--space-3)' }}>
                                                Evening
                                            </h4>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                                                {slots.filter(s => parseInt(s.time) >= 17).map((slot) => (
                                                    <button
                                                        key={slot.time}
                                                        onClick={() => slot.available && handleTimeSelect(slot.time)}
                                                        disabled={!slot.available}
                                                        style={{
                                                            padding: 'var(--space-2) var(--space-4)',
                                                            borderRadius: 'var(--radius-md)',
                                                            border: selectedTime === slot.time ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                                                            background: !slot.available ? 'var(--neutral-100)' : selectedTime === slot.time ? 'var(--accent)' : 'var(--card-bg)',
                                                            color: !slot.available ? 'var(--neutral-400)' : 'var(--foreground)',
                                                            cursor: slot.available ? 'pointer' : 'not-allowed',
                                                            fontSize: '0.875rem',
                                                            fontWeight: 500,
                                                            textDecoration: !slot.available ? 'line-through' : 'none',
                                                            transition: 'all 0.2s',
                                                        }}
                                                    >
                                                        {formatTime(slot.time)}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Step 3: Patient Details */}
                        {currentStep === 3 && (
                            <div>
                                <button
                                    onClick={() => setCurrentStep(2)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        color: 'var(--primary)',
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        marginBottom: 'var(--space-4)',
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                    }}
                                >
                                    ← Back to Time Selection
                                </button>
                                <h3 style={{ marginBottom: 'var(--space-2)' }}>Your Details</h3>
                                <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)', fontSize: '0.9375rem' }}>
                                    Please provide your information to complete the booking.
                                </p>

                                {/* Selected Summary */}
                                <div
                                    style={{
                                        background: 'var(--accent)',
                                        borderRadius: 'var(--radius-lg)',
                                        padding: 'var(--space-4)',
                                        marginBottom: 'var(--space-6)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        flexWrap: 'wrap',
                                        gap: 'var(--space-4)',
                                    }}
                                >
                                    <div>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--muted)', margin: 0 }}>Selected Date & Time</p>
                                        <p style={{ fontWeight: 600, color: 'var(--primary)', margin: 0 }}>
                                            {new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })} at {formatTime(selectedTime)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setCurrentStep(1)}
                                        style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--primary)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                        }}
                                    >
                                        Change
                                    </button>
                                </div>

                                {error && (
                                    <div
                                        style={{
                                            background: '#fee2e2',
                                            color: '#991b1b',
                                            padding: 'var(--space-3) var(--space-4)',
                                            borderRadius: 'var(--radius-md)',
                                            marginBottom: 'var(--space-4)',
                                            fontSize: '0.875rem',
                                        }}
                                    >
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div style={{ marginBottom: 'var(--space-4)' }}>
                                        <label className="input-label">Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleFormChange}
                                            required
                                            className="input"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div style={{ marginBottom: 'var(--space-4)' }}>
                                        <label className="input-label">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleFormChange}
                                            required
                                            className="input"
                                            placeholder="your@email.com"
                                        />
                                    </div>

                                    <div style={{ marginBottom: 'var(--space-4)' }}>
                                        <label className="input-label">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleFormChange}
                                            required
                                            className="input"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>

                                    <div style={{ marginBottom: 'var(--space-6)' }}>
                                        <label className="input-label">Reason for Visit (Optional)</label>
                                        <textarea
                                            name="reason"
                                            value={formData.reason}
                                            onChange={handleFormChange}
                                            className="input"
                                            rows={3}
                                            placeholder="Brief description of your health concern..."
                                            style={{ resize: 'vertical' }}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="btn btn-primary btn-large"
                                        style={{ width: '100%' }}
                                    >
                                        {loading ? 'Booking...' : 'Confirm Appointment'}
                                    </button>
                                </form>
                            </div>
                        )}

                        {/* Step 4: Success */}
                        {currentStep === 4 && bookingComplete && (
                            <div ref={successRef} style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
                                <div
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: 'var(--radius-full)',
                                        background: 'var(--medical-green-100)',
                                        color: 'var(--medical-green-600)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto var(--space-6)',
                                    }}
                                >
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                </div>

                                <h2 style={{ marginBottom: 'var(--space-2)' }}>Appointment Booked!</h2>
                                <p style={{ color: 'var(--muted)', marginBottom: 'var(--space-6)' }}>
                                    Your appointment has been successfully scheduled.
                                </p>

                                <div
                                    style={{
                                        background: 'var(--neutral-50)',
                                        borderRadius: 'var(--radius-lg)',
                                        padding: 'var(--space-6)',
                                        marginBottom: 'var(--space-6)',
                                        textAlign: 'left',
                                    }}
                                >
                                    <h4 style={{ marginBottom: 'var(--space-4)', fontSize: '1rem' }}>Appointment Details</h4>
                                    <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--muted)' }}>Confirmation ID</span>
                                            <span style={{ fontWeight: 500, fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>{appointmentId}</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--muted)' }}>Date</span>
                                            <span style={{ fontWeight: 500 }}>{new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--muted)' }}>Time</span>
                                            <span style={{ fontWeight: 500 }}>{formatTime(selectedTime)}</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--muted)' }}>Patient</span>
                                            <span style={{ fontWeight: 500 }}>{formData.name}</span>
                                        </div>
                                    </div>
                                </div>

                                <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: 'var(--space-6)' }}>
                                    A confirmation email will be sent to <strong>{formData.email}</strong>
                                </p>

                                <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <Link href="/" className="btn btn-primary">
                                        Back to Home
                                    </Link>
                                    <button
                                        onClick={() => {
                                            setCurrentStep(1);
                                            setSelectedDate('');
                                            setSelectedTime('');
                                            setFormData({ name: '', email: '', phone: '', reason: '' });
                                            setBookingComplete(false);
                                        }}
                                        className="btn btn-secondary"
                                    >
                                        Book Another
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
