'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { getDashboardStats, getTodaysAppointments, getUpcomingAppointments } from '@/lib/db/queries';

interface DashboardData {
    stats: ReturnType<typeof getDashboardStats>;
    todaysAppointments: ReturnType<typeof getTodaysAppointments>;
    upcomingAppointments: ReturnType<typeof getUpcomingAppointments>;
}

export default function DashboardPage() {
    const statsRef = useRef<HTMLDivElement>(null);
    const [data, setData] = useState<DashboardData | null>(null);

    useEffect(() => {
        // Fetch data
        setData({
            stats: getDashboardStats(),
            todaysAppointments: getTodaysAppointments(),
            upcomingAppointments: getUpcomingAppointments(5),
        });
    }, []);

    useEffect(() => {
        registerGsapPlugins();

        if (statsRef.current && data) {
            gsap.fromTo(
                statsRef.current.querySelectorAll('.stat-card'),
                { y: 40, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.7)' }
            );
        }
    }, [data]);

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, { bg: string; text: string }> = {
            pending: { bg: '#fef3c7', text: '#92400e' },
            confirmed: { bg: '#dcfce7', text: '#166534' },
            cancelled: { bg: '#fee2e2', text: '#991b1b' },
            completed: { bg: '#e0efff', text: '#004dad' },
        };
        return colors[status] || colors.pending;
    };

    if (!data) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
                <div className="loader-spinner" />
            </div>
        );
    }

    const statCards = [
        {
            label: "Today's Appointments",
            value: data.stats.todayAppointments,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
            ),
            color: 'var(--primary)',
            bg: 'var(--accent)',
        },
        {
            label: 'Total Patients',
            value: data.stats.totalPatients,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
            color: 'var(--medical-green-600)',
            bg: 'var(--medical-green-50)',
        },
        {
            label: 'Pending',
            value: data.stats.pendingAppointments,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                </svg>
            ),
            color: '#92400e',
            bg: '#fef3c7',
        },
        {
            label: 'Completed Today',
            value: data.stats.completedToday,
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22,4 12,14.01 9,11.01" />
                </svg>
            ),
            color: 'var(--medical-green-600)',
            bg: 'var(--medical-green-50)',
        },
    ];

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-2)' }}>Welcome back, Dr. Sharma</h1>
                <p style={{ color: 'var(--muted)' }}>
                    Here&apos;s what&apos;s happening at your clinic today.
                </p>
            </div>

            {/* Stats Grid */}
            <div ref={statsRef} className="grid-4" style={{ marginBottom: 'var(--space-8)' }}>
                {statCards.map((stat, index) => (
                    <div
                        key={index}
                        className="dashboard-card stat-card"
                        style={{ padding: 'var(--space-6)' }}
                    >
                        <div className="dashboard-stat">
                            <div
                                className="dashboard-stat-icon"
                                style={{ background: stat.bg, color: stat.color }}
                            >
                                {stat.icon}
                            </div>
                            <div className="dashboard-stat-content">
                                <h3>{stat.label}</h3>
                                <div className="dashboard-stat-number" style={{ color: stat.color }}>
                                    {stat.value}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: 'var(--space-6)',
                }}
            >
                {/* Today's Appointments */}
                <div className="dashboard-card">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        <h3 style={{ fontSize: '1.125rem' }}>Today&apos;s Appointments</h3>
                        <Link
                            href="/dashboard/appointments"
                            style={{
                                fontSize: '0.875rem',
                                color: 'var(--primary)',
                                textDecoration: 'none',
                                fontWeight: 500,
                            }}
                        >
                            View All →
                        </Link>
                    </div>

                    {data.todaysAppointments.length === 0 ? (
                        <div
                            style={{
                                textAlign: 'center',
                                padding: 'var(--space-8)',
                                color: 'var(--muted)',
                            }}
                        >
                            <svg
                                width="48"
                                height="48"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                style={{ margin: '0 auto var(--space-4)', opacity: 0.5 }}
                            >
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <p>No appointments scheduled for today</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {data.todaysAppointments.slice(0, 5).map((apt) => {
                                const statusColor = getStatusColor(apt.status);
                                return (
                                    <div
                                        key={apt.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-4)',
                                            padding: 'var(--space-3)',
                                            borderRadius: 'var(--radius-lg)',
                                            background: 'var(--neutral-50)',
                                        }}
                                    >
                                        {/* Time */}
                                        <div
                                            style={{
                                                minWidth: '70px',
                                                fontWeight: 600,
                                                fontSize: '0.875rem',
                                                color: 'var(--primary)',
                                            }}
                                        >
                                            {formatTime(apt.time)}
                                        </div>

                                        {/* Patient Info */}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 500, fontSize: '0.9375rem' }}>
                                                {apt.patientName}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                {apt.reason || 'General Consultation'}
                                            </div>
                                        </div>

                                        {/* Status */}
                                        <span
                                            className="badge"
                                            style={{
                                                background: statusColor.bg,
                                                color: statusColor.text,
                                            }}
                                        >
                                            {apt.status}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Upcoming Appointments */}
                <div className="dashboard-card">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--space-4)',
                        }}
                    >
                        <h3 style={{ fontSize: '1.125rem' }}>Upcoming Appointments</h3>
                    </div>

                    {data.upcomingAppointments.length === 0 ? (
                        <div
                            style={{
                                textAlign: 'center',
                                padding: 'var(--space-8)',
                                color: 'var(--muted)',
                            }}
                        >
                            <p>No upcoming appointments</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {data.upcomingAppointments.map((apt) => {
                                const statusColor = getStatusColor(apt.status);
                                const aptDate = new Date(apt.date);
                                const isToday = aptDate.toDateString() === new Date().toDateString();

                                return (
                                    <div
                                        key={apt.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--space-4)',
                                            padding: 'var(--space-3)',
                                            borderRadius: 'var(--radius-lg)',
                                            background: 'var(--neutral-50)',
                                        }}
                                    >
                                        {/* Date */}
                                        <div
                                            style={{
                                                minWidth: '60px',
                                                textAlign: 'center',
                                                padding: 'var(--space-2)',
                                                borderRadius: 'var(--radius-md)',
                                                background: isToday ? 'var(--primary)' : 'var(--card-bg)',
                                                color: isToday ? 'white' : 'var(--foreground)',
                                            }}
                                        >
                                            <div style={{ fontSize: '0.625rem', textTransform: 'uppercase', opacity: 0.8 }}>
                                                {aptDate.toLocaleDateString('en-IN', { weekday: 'short' })}
                                            </div>
                                            <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                                                {aptDate.getDate()}
                                            </div>
                                        </div>

                                        {/* Info */}
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 500, fontSize: '0.9375rem' }}>
                                                {apt.patientName}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                {formatTime(apt.time)} • {apt.reason || 'Consultation'}
                                            </div>
                                        </div>

                                        {/* Status */}
                                        <span
                                            className="badge"
                                            style={{
                                                background: statusColor.bg,
                                                color: statusColor.text,
                                            }}
                                        >
                                            {apt.status}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-card" style={{ marginTop: 'var(--space-6)' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)' }}>Quick Actions</h3>
                <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                    <Link href="/dashboard/appointments" className="btn btn-primary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        Manage Appointments
                    </Link>
                    <Link href="/dashboard/patients" className="btn btn-secondary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="8.5" cy="7" r="4" />
                            <line x1="20" y1="8" x2="20" y2="14" />
                            <line x1="23" y1="11" x2="17" y2="11" />
                        </svg>
                        View Patients
                    </Link>
                    <Link href="/" className="btn btn-secondary">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                            <polyline points="9,22 9,12 15,12 15,22" />
                        </svg>
                        View Website
                    </Link>
                </div>
            </div>
        </div>
    );
}
