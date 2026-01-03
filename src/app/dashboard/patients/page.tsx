'use client';

import { useEffect, useState, useRef } from 'react';
import { gsap, registerGsapPlugins } from '@/lib/gsap/config';
import { getAllPatients, getAllAppointments } from '@/lib/db/queries';
import type { DBPatient, DBAppointment } from '@/lib/db/schema';

export default function PatientsPage() {
    const [patients, setPatients] = useState<DBPatient[]>([]);
    const [appointments, setAppointments] = useState<DBAppointment[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPatient, setSelectedPatient] = useState<DBPatient | null>(null);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setPatients(getAllPatients());
        setAppointments(getAllAppointments());
    }, []);

    useEffect(() => {
        registerGsapPlugins();

        if (listRef.current) {
            gsap.fromTo(
                listRef.current.querySelectorAll('.patient-card'),
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, stagger: 0.05, duration: 0.4, ease: 'power3.out' }
            );
        }
    }, [patients]);

    const filteredPatients = patients.filter(
        (patient) =>
            patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            patient.phone.includes(searchQuery)
    );

    const getPatientAppointments = (patientId: string) => {
        return appointments.filter((apt) => apt.patientId === patientId);
    };

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number);
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
    };

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
                <h1 style={{ fontSize: '1.75rem', marginBottom: 'var(--space-2)' }}>Patients</h1>
                <p style={{ color: 'var(--muted)' }}>
                    View and manage patient records and visit history.
                </p>
            </div>

            {/* Search */}
            <div style={{ marginBottom: 'var(--space-6)', maxWidth: '400px' }}>
                <input
                    type="search"
                    placeholder="Search by name, email, or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input"
                />
            </div>

            {/* Content */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: selectedPatient ? '1fr 400px' : '1fr',
                    gap: 'var(--space-6)',
                }}
            >
                {/* Patient List */}
                <div ref={listRef}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: 'var(--space-4)',
                        }}
                    >
                        {filteredPatients.length === 0 ? (
                            <div
                                style={{
                                    gridColumn: '1 / -1',
                                    textAlign: 'center',
                                    padding: 'var(--space-12)',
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
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                    <circle cx="9" cy="7" r="4" />
                                </svg>
                                <p>No patients found</p>
                            </div>
                        ) : (
                            filteredPatients.map((patient) => {
                                const patientApts = getPatientAppointments(patient.id);
                                const isSelected = selectedPatient?.id === patient.id;

                                return (
                                    <div
                                        key={patient.id}
                                        className="dashboard-card patient-card"
                                        onClick={() => setSelectedPatient(isSelected ? null : patient)}
                                        style={{
                                            cursor: 'pointer',
                                            border: isSelected ? '2px solid var(--primary)' : '1px solid var(--card-border)',
                                            transition: 'all 0.2s',
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                                            <div
                                                style={{
                                                    width: '48px',
                                                    height: '48px',
                                                    borderRadius: 'var(--radius-full)',
                                                    background: 'var(--accent)',
                                                    color: 'var(--primary)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontWeight: 600,
                                                    fontSize: '1rem',
                                                }}
                                            >
                                                {patient.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>{patient.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                    {patientApts.length} visit{patientApts.length !== 1 ? 's' : ''}
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ fontSize: '0.875rem', color: 'var(--neutral-600)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                    <polyline points="22,6 12,13 2,6" />
                                                </svg>
                                                {patient.email}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                                                </svg>
                                                {patient.phone}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* Patient Details Sidebar */}
                {selectedPatient && (
                    <div className="dashboard-card" style={{ alignSelf: 'start', position: 'sticky', top: 'var(--space-4)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                            <h3 style={{ fontSize: '1.125rem' }}>Patient Details</h3>
                            <button
                                onClick={() => setSelectedPatient(null)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'var(--muted)',
                                    padding: '0.25rem',
                                }}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M6 6L18 18M6 18L18 6" />
                                </svg>
                            </button>
                        </div>

                        {/* Patient Info */}
                        <div style={{ marginBottom: 'var(--space-6)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                                <div
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: 'var(--radius-full)',
                                        background: 'var(--accent)',
                                        color: 'var(--primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 600,
                                        fontSize: '1.5rem',
                                    }}
                                >
                                    {selectedPatient.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '1.25rem' }}>{selectedPatient.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--muted)' }}>
                                        Patient since {formatDate(selectedPatient.createdAt)}
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gap: 'var(--space-3)', fontSize: '0.9375rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>Email</div>
                                    <div>{selectedPatient.email}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: '0.25rem' }}>Phone</div>
                                    <div>{selectedPatient.phone}</div>
                                </div>
                            </div>
                        </div>

                        {/* Visit History */}
                        <div>
                            <h4 style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: 'var(--space-3)' }}>
                                Visit History
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                {getPatientAppointments(selectedPatient.id).length === 0 ? (
                                    <p style={{ fontSize: '0.875rem', color: 'var(--muted)', fontStyle: 'italic' }}>
                                        No visit history
                                    </p>
                                ) : (
                                    getPatientAppointments(selectedPatient.id)
                                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                                        .slice(0, 5)
                                        .map((apt) => (
                                            <div
                                                key={apt.id}
                                                style={{
                                                    padding: 'var(--space-3)',
                                                    borderRadius: 'var(--radius-md)',
                                                    background: 'var(--neutral-50)',
                                                    fontSize: '0.875rem',
                                                }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                                    <span style={{ fontWeight: 500 }}>{formatDate(apt.date)}</span>
                                                    <span style={{ color: 'var(--primary)' }}>{formatTime(apt.time)}</span>
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                                                    {apt.reason || 'General Consultation'} • {apt.status}
                                                </div>
                                            </div>
                                        ))
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
