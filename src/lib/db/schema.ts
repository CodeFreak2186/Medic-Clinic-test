// Database schema types and mock data store
// In production, replace with real SQLite/PostgreSQL

export interface DBPatient {
    id: string;
    name: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: 'male' | 'female' | 'other';
    createdAt: string;
}

export interface DBAppointment {
    id: string;
    patientId: string;
    patientName: string;
    patientEmail: string;
    patientPhone: string;
    date: string;
    time: string;
    duration: number;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
    reason?: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface DBBlockedSlot {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    reason: string;
    createdAt: string;
}

export interface DBUser {
    id: string;
    email: string;
    name: string;
    role: 'doctor' | 'patient' | 'admin';
    otpCode?: string;
    otpExpires?: string;
    createdAt: string;
}

// In-memory store (replace with SQLite in production)
class MemoryDB {
    patients: Map<string, DBPatient> = new Map();
    appointments: Map<string, DBAppointment> = new Map();
    blockedSlots: Map<string, DBBlockedSlot> = new Map();
    users: Map<string, DBUser> = new Map();

    constructor() {
        // Seed with demo data
        this.seedDemoData();
    }

    private seedDemoData() {
        // Demo doctor user
        this.users.set('doctor-1', {
            id: 'doctor-1',
            email: 'doctor@medicare.in',
            name: 'Dr. Sharma',
            role: 'doctor',
            createdAt: new Date().toISOString(),
        });

        // Demo patients
        const patientNames = ['Rahul Gupta', 'Priya Patel', 'Amit Kumar', 'Sneha Singh'];
        patientNames.forEach((name, i) => {
            const id = `patient-${i + 1}`;
            this.patients.set(id, {
                id,
                name,
                email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
                phone: `+91 98765 ${43210 + i}`,
                createdAt: new Date().toISOString(),
            });
        });

        // Demo appointments for today and next few days
        const today = new Date();
        const times = ['09:00', '10:00', '11:30', '14:00', '15:30', '17:00'];
        const statuses: DBAppointment['status'][] = ['confirmed', 'pending', 'completed'];

        for (let day = 0; day < 5; day++) {
            const date = new Date(today);
            date.setDate(date.getDate() + day);
            const dateStr = date.toISOString().split('T')[0];

            times.slice(0, Math.floor(Math.random() * 4) + 2).forEach((time, i) => {
                const patientId = `patient-${(i % 4) + 1}`;
                const patient = this.patients.get(patientId)!;
                const id = `apt-${dateStr}-${time.replace(':', '')}`;

                this.appointments.set(id, {
                    id,
                    patientId,
                    patientName: patient.name,
                    patientEmail: patient.email,
                    patientPhone: patient.phone,
                    date: dateStr,
                    time,
                    duration: 30,
                    status: day === 0 && i < 2 ? 'completed' : statuses[i % statuses.length],
                    reason: ['General Checkup', 'Follow-up', 'Consultation'][i % 3],
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                });
            });
        }
    }

    // Generate unique ID
    generateId(prefix: string): string {
        return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}

// Singleton instance
export const db = new MemoryDB();
