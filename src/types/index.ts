// Core Types for the Medical Clinic MVP

/* ===== USER & AUTH ===== */
export type UserRole = 'doctor' | 'patient' | 'admin';

export interface User {
    id: string;
    email: string;
    phone: string;
    role: UserRole;
    createdAt: string;
    updatedAt: string;
}

/* ===== PATIENT ===== */
export interface Patient {
    id: string;
    userId?: string;
    name: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
    bloodGroup?: string;
    allergies?: string;
    chronicConditions?: string;
    currentMedications?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    createdAt: string;
    updatedAt: string;
}

/* ===== DOCTOR ===== */
export interface Doctor {
    id: string;
    userId?: string;
    // Personal Details
    fullName: string;
    email: string;
    phone: string;
    profilePhoto?: string;
    // Professional Details
    specialization: string;
    qualification: string;
    experience: number; // years
    registrationNumber: string;
    bio?: string;
    // Clinic Details
    clinicName: string;
    clinicAddress: string;
    clinicCity: string;
    clinicPhone?: string;
    clinicCoordinates?: { lat: number; lng: number };
    // Availability
    consultationFee: number;
    workingDays: string[];
    workingHoursStart: string;
    workingHoursEnd: string;
    slotDuration: number; // minutes
    // Status
    isVerified: boolean;
    isActive: boolean;
    rating?: number;
    reviewCount?: number;
    createdAt: string;
    updatedAt: string;
}

/* ===== APPOINTMENT ===== */
export type AppointmentStatus =
    | 'pending'
    | 'confirmed'
    | 'cancelled'
    | 'completed'
    | 'no-show'
    | 'rescheduled';

export interface Appointment {
    id: string;
    patientId: string;
    patientName: string;
    patientEmail: string;
    patientPhone: string;
    doctorId?: string;
    doctorName?: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM
    reason?: string;
    notes?: string;
    status: AppointmentStatus;
    consultationFee?: number;
    paymentStatus?: 'pending' | 'paid' | 'refunded';
    createdAt: string;
    updatedAt: string;
}

/* ===== BLOCKED SLOTS ===== */
export interface BlockedSlot {
    id: string;
    doctorId?: string;
    date: string;
    startTime: string;
    endTime: string;
    reason?: string;
    createdAt: string;
}

/* ===== TIME SLOTS ===== */
export interface TimeSlot {
    time: string;
    available: boolean;
    appointmentId?: string;
}

/* ===== EMAIL ===== */
export interface Email {
    id: string;
    from: string;
    to: string;
    subject: string;
    body: string;
    date: string;
    read: boolean;
    tags: string[];
}

/* ===== DASHBOARD STATS ===== */
export interface DashboardStats {
    todayAppointments: number;
    totalPatients: number;
    pendingAppointments: number;
    completedToday: number;
    weeklyAppointments?: number;
    monthlyRevenue?: number;
    avgRating?: number;
}

/* ===== CLINIC CONFIG ===== */
export interface ClinicConfig {
    name: string;
    tagline?: string;
    logo?: string;
    address: string;
    city: string;
    phone: string;
    email: string;
    workingHours: {
        [day: string]: { open: string; close: string } | null;
    };
    socialLinks?: {
        facebook?: string;
        twitter?: string;
        instagram?: string;
        linkedin?: string;
    };
    googleMapsEmbed?: string;
    whatsappNumber?: string;
}

/* ===== API RESPONSE ===== */
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

/* ===== FORM STATES ===== */
export interface DoctorFormData {
    fullName: string;
    email: string;
    phone: string;
    profilePhoto: string;
    specialization: string;
    qualification: string;
    experience: string;
    registrationNumber: string;
    clinicName: string;
    clinicAddress: string;
    clinicCity: string;
    clinicPhone: string;
    consultationFee: string;
    workingDays: string[];
    workingHoursStart: string;
    workingHoursEnd: string;
    slotDuration: string;
}

export interface PatientFormData {
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup: string;
    allergies: string;
    chronicConditions: string;
    currentMedications: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
    emergencyContactRelation: string;
}

/* ===== BOOKING FORM ===== */
export interface BookingFormData {
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    reason?: string;
}

