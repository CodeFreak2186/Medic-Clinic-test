'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { getAllAppointments, updateAppointment } from '@/lib/db/queries';
import type { DBAppointment } from '@/lib/db/schema';

type StatusFilter = 'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled';

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState<DBAppointment[]>([]);
    const [filter, setFilter] = useState<StatusFilter>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const tableRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setAppointments(getAllAppointments());
    }, []);

    useEffect(() => {
        registerGsapPlugins();

        if (tableRef.current) {
            gsap.fromTo(
                tableRef.current.querySelectorAll('tr'),
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, stagger: 0.03, duration: 0.4, ease: 'power3.out' }
            );
        }
    }, [appointments, filter]);

    const handleStatusChange = (id: string, newStatus: DBAppointment['status']) => {
        updateAppointment(id, { status: newStatus });
        setAppointments(getAllAppointments());
    };

    const filteredAppointments = appointments.filter((apt) => {
        const matchesFilter = filter === 'all' || apt.status === filter;
        const matchesSearch =
            apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            apt.patientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
            apt.patientPhone.includes(searchQuery);
        return matchesFilter && matchesSearch;
    });

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
        });
    };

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
            'no-show': { bg: '#f3f4f6', text: '#4b5563' },
        };
        return colors[status] || colors.pending;
    };

    const statusCounts = {
        all: appointments.length,
        pending: appointments.filter((a) => a.status === 'pending').length,
        confirmed: appointments.filter((a) => a.status === 'confirmed').length,
        completed: appointments.filter((a) => a.status === 'completed').length,
        cancelled: appointments.filter((a) => a.status === 'cancelled').length,
    };

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
                <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-2)' }}>Appointments</h1>
                <p style={{ color: 'var(--muted)' }}>
                    Manage all patient appointments, confirm bookings, and update statuses.
                </p>
            </div>

            {/* Filters */}
            <div
                style={{
                    display: 'flex',
                    gap: 'var(--space-4)',
                    marginBottom: 'var(--space-6)',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                }}
            >
                {/* Status Filters */}
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as StatusFilter[]).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            style={{
                                padding: 'var(--space-2) var(--space-4)',
                                borderRadius: 'var(--radius-full)',
                                border: 'none',
                                background: filter === status ? 'var(--primary)' : 'var(--neutral-100)',
                                color: filter === status ? 'white' : 'var(--neutral-600)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-2)',
                                transition: 'all 0.2s',
                            }}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                            <span
                                style={{
                                    background: filter === status ? 'rgba(255,255,255,0.2)' : 'var(--neutral-200)',
                                    padding: '0.125rem 0.5rem',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '0.75rem',
                                }}
                            >
                                {statusCounts[status]}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div style={{ flex: 1, minWidth: '200px', maxWidth: '300px' }}>
                    <input
                        type="search"
                        placeholder="Search patients..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input"
                        style={{ padding: 'var(--space-2) var(--space-4)' }}
                    />
                </div>
            </div>

            {/* Appointments Table */}
            <div ref={tableRef} className="table-container" style={{ background: 'var(--card-bg)' }}>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Patient</th>
                            <th>Date & Time</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length === 0 ? (
                            <tr>
                                <td colSpan={5} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--muted)' }}>
                                    No appointments found
                                </td>
                            </tr>
                        ) : (
                            filteredAppointments.map((apt) => {
                                const statusColor = getStatusColor(apt.status);
                                const isToday = apt.date === new Date().toISOString().split('T')[0];

                                return (
                                    <tr key={apt.id}>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                                                <div
                                                    style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: 'var(--radius-full)',
                                                        background: 'var(--accent)',
                                                        color: 'var(--primary)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontWeight: 600,
                                                        fontSize: '0.875rem',
                                                    }}
                                                >
                                                    {apt.patientName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 500 }}>{apt.patientName}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                        {apt.patientPhone}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                                {isToday && (
                                                    <span
                                                        style={{
                                                            background: 'var(--primary)',
                                                            color: 'white',
                                                            padding: '0.125rem 0.375rem',
                                                            borderRadius: 'var(--radius-sm)',
                                                            fontSize: '0.625rem',
                                                            fontWeight: 600,
                                                        }}
                                                    >
                                                        TODAY
                                                    </span>
                                                )}
                                                {formatDate(apt.date)}
                                            </div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--primary)' }}>
                                                {formatTime(apt.time)}
                                            </div>
                                        </td>
                                        <td style={{ color: 'var(--neutral-600)' }}>
                                            {apt.reason || 'General Consultation'}
                                        </td>
                                        <td>
                                            <span
                                                className="badge"
                                                style={{
                                                    background: statusColor.bg,
                                                    color: statusColor.text,
                                                }}
                                            >
                                                {apt.status}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                                                {apt.status === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleStatusChange(apt.id, 'confirmed')}
                                                            style={{
                                                                padding: 'var(--space-1) var(--space-2)',
                                                                borderRadius: 'var(--radius-sm)',
                                                                border: 'none',
                                                                background: 'var(--medical-green-500)',
                                                                color: 'white',
                                                                fontSize: '0.75rem',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            Confirm
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusChange(apt.id, 'cancelled')}
                                                            style={{
                                                                padding: 'var(--space-1) var(--space-2)',
                                                                borderRadius: 'var(--radius-sm)',
                                                                border: 'none',
                                                                background: 'var(--error)',
                                                                color: 'white',
                                                                fontSize: '0.75rem',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            Cancel
                                                        </button>
                                                    </>
                                                )}
                                                {apt.status === 'confirmed' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleStatusChange(apt.id, 'completed')}
                                                            style={{
                                                                padding: 'var(--space-1) var(--space-2)',
                                                                borderRadius: 'var(--radius-sm)',
                                                                border: 'none',
                                                                background: 'var(--primary)',
                                                                color: 'white',
                                                                fontSize: '0.75rem',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            Complete
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusChange(apt.id, 'no-show')}
                                                            style={{
                                                                padding: 'var(--space-1) var(--space-2)',
                                                                borderRadius: 'var(--radius-sm)',
                                                                border: '1px solid var(--card-border)',
                                                                background: 'transparent',
                                                                color: 'var(--muted)',
                                                                fontSize: '0.75rem',
                                                                cursor: 'pointer',
                                                            }}
                                                        >
                                                            No-show
                                                        </button>
                                                    </>
                                                )}
                                                {(apt.status === 'completed' || apt.status === 'cancelled' || apt.status === 'no-show') && (
                                                    <span style={{ fontSize: '0.75rem', color: 'var(--muted)', fontStyle: 'italic' }}>
                                                        No actions
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
