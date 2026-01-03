import { db, DBAppointment, DBPatient, DBBlockedSlot } from './schema';

// ===== APPOINTMENT QUERIES =====

export function getAllAppointments(): DBAppointment[] {
    return Array.from(db.appointments.values()).sort((a, b) => {
        const dateCompare = a.date.localeCompare(b.date);
        if (dateCompare !== 0) return dateCompare;
        return a.time.localeCompare(b.time);
    });
}

export function getAppointmentsByDate(date: string): DBAppointment[] {
    return getAllAppointments().filter((apt) => apt.date === date);
}

export function getAppointmentById(id: string): DBAppointment | undefined {
    return db.appointments.get(id);
}

export function getTodaysAppointments(): DBAppointment[] {
    const today = new Date().toISOString().split('T')[0];
    return getAppointmentsByDate(today);
}

export function getUpcomingAppointments(limit?: number): DBAppointment[] {
    const today = new Date().toISOString().split('T')[0];
    const upcoming = getAllAppointments()
        .filter((apt) => apt.date >= today && apt.status !== 'cancelled' && apt.status !== 'completed');
    return limit ? upcoming.slice(0, limit) : upcoming;
}

export function createAppointment(data: Omit<DBAppointment, 'id' | 'createdAt' | 'updatedAt'>): DBAppointment {
    const id = db.generateId('apt');
    const now = new Date().toISOString();

    const appointment: DBAppointment = {
        ...data,
        id,
        createdAt: now,
        updatedAt: now,
    };

    db.appointments.set(id, appointment);
    return appointment;
}

export function updateAppointment(id: string, data: Partial<DBAppointment>): DBAppointment | null {
    const existing = db.appointments.get(id);
    if (!existing) return null;

    const updated: DBAppointment = {
        ...existing,
        ...data,
        updatedAt: new Date().toISOString(),
    };

    db.appointments.set(id, updated);
    return updated;
}

export function deleteAppointment(id: string): boolean {
    return db.appointments.delete(id);
}

// ===== PATIENT QUERIES =====

export function getAllPatients(): DBPatient[] {
    return Array.from(db.patients.values());
}

export function getPatientById(id: string): DBPatient | undefined {
    return db.patients.get(id);
}

export function getPatientByEmail(email: string): DBPatient | undefined {
    return Array.from(db.patients.values()).find((p) => p.email === email);
}

export function createPatient(data: Omit<DBPatient, 'id' | 'createdAt'>): DBPatient {
    const id = db.generateId('patient');

    const patient: DBPatient = {
        ...data,
        id,
        createdAt: new Date().toISOString(),
    };

    db.patients.set(id, patient);
    return patient;
}

export function updatePatient(id: string, data: Partial<DBPatient>): DBPatient | null {
    const existing = db.patients.get(id);
    if (!existing) return null;

    const updated: DBPatient = {
        ...existing,
        ...data,
    };

    db.patients.set(id, updated);
    return updated;
}

// ===== BLOCKED SLOTS QUERIES =====

export function getBlockedSlots(date: string): DBBlockedSlot[] {
    return Array.from(db.blockedSlots.values()).filter((slot) => slot.date === date);
}

export function createBlockedSlot(data: Omit<DBBlockedSlot, 'id' | 'createdAt'>): DBBlockedSlot {
    const id = db.generateId('blocked');

    const slot: DBBlockedSlot = {
        ...data,
        id,
        createdAt: new Date().toISOString(),
    };

    db.blockedSlots.set(id, slot);
    return slot;
}

export function deleteBlockedSlot(id: string): boolean {
    return db.blockedSlots.delete(id);
}

// ===== DASHBOARD STATS =====

export function getDashboardStats() {
    const today = new Date().toISOString().split('T')[0];
    const allAppointments = getAllAppointments();
    const todaysAppointments = allAppointments.filter((a) => a.date === today);

    // Calculate week start
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekStartStr = weekStart.toISOString().split('T')[0];

    return {
        todayAppointments: todaysAppointments.length,
        totalPatients: db.patients.size,
        pendingAppointments: allAppointments.filter((a) => a.status === 'pending').length,
        completedToday: todaysAppointments.filter((a) => a.status === 'completed').length,
        weeklyAppointments: allAppointments.filter((a) => a.date >= weekStartStr).length,
        confirmedToday: todaysAppointments.filter((a) => a.status === 'confirmed').length,
    };
}

// ===== SLOT AVAILABILITY =====

export function getAvailableSlots(date: string): { time: string; available: boolean }[] {
    // Clinic hours: 9 AM to 8 PM, 30-minute slots
    const slots: { time: string; available: boolean }[] = [];
    const existingAppointments = getAppointmentsByDate(date)
        .filter((a) => a.status !== 'cancelled');
    const blockedSlots = getBlockedSlots(date);

    const startHour = 9;
    const endHour = 20;
    const slotDuration = 30;

    for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += slotDuration) {
            const time = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

            // Check if slot is taken
            const isTaken = existingAppointments.some((apt) => apt.time === time);

            // Check if slot is blocked
            const isBlocked = blockedSlots.some((block) => {
                return time >= block.startTime && time < block.endTime;
            });

            // Check if slot is in the past (for today)
            const now = new Date();
            const today = now.toISOString().split('T')[0];
            let isPast = false;
            if (date === today) {
                const [slotHour, slotMinute] = time.split(':').map(Number);
                const slotTime = slotHour * 60 + slotMinute;
                const currentTime = now.getHours() * 60 + now.getMinutes();
                isPast = slotTime <= currentTime + 30; // 30 min buffer
            }

            slots.push({
                time,
                available: !isTaken && !isBlocked && !isPast,
            });
        }
    }

    return slots;
}
