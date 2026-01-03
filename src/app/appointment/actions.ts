'use server';

import {
    createAppointment,
    createPatient,
    getPatientByEmail,
    getAvailableSlots,
    getAppointmentById,
    updateAppointment,
    deleteAppointment,
} from '@/lib/db/queries';
import type { BookingFormData, ApiResponse, Appointment } from '@/types';

export async function getAvailableSlotsAction(date: string): Promise<ApiResponse<{ time: string; available: boolean }[]>> {
    try {
        const slots = getAvailableSlots(date);
        return { success: true, data: slots };
    } catch (error) {
        console.error('Error getting slots:', error);
        return { success: false, error: 'Failed to get available slots' };
    }
}

export async function createAppointmentAction(formData: BookingFormData): Promise<ApiResponse<{ appointmentId: string }>> {
    try {
        // Validate input
        if (!formData.date || !formData.time || !formData.name || !formData.email || !formData.phone) {
            return { success: false, error: 'All fields are required' };
        }

        // Check slot availability
        const slots = getAvailableSlots(formData.date);
        const selectedSlot = slots.find(s => s.time === formData.time);
        if (!selectedSlot?.available) {
            return { success: false, error: 'Selected time slot is no longer available' };
        }

        // Get or create patient
        let patient = getPatientByEmail(formData.email);
        if (!patient) {
            patient = createPatient({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
            });
        }

        // Create appointment
        const appointment = createAppointment({
            patientId: patient.id,
            patientName: formData.name,
            patientEmail: formData.email,
            patientPhone: formData.phone,
            date: formData.date,
            time: formData.time,
            duration: 30,
            status: 'pending',
            reason: formData.reason,
        });

        // TODO: Send confirmation email
        // await sendConfirmationEmail(appointment);

        return {
            success: true,
            data: { appointmentId: appointment.id },
            message: 'Appointment booked successfully! You will receive a confirmation shortly.'
        };
    } catch (error) {
        console.error('Error creating appointment:', error);
        return { success: false, error: 'Failed to book appointment. Please try again.' };
    }
}

export async function updateAppointmentStatusAction(
    id: string,
    status: 'confirmed' | 'cancelled' | 'completed' | 'no-show'
): Promise<ApiResponse<Appointment>> {
    try {
        const updated = updateAppointment(id, { status });
        if (!updated) {
            return { success: false, error: 'Appointment not found' };
        }
        return { success: true, data: updated as unknown as Appointment };
    } catch (error) {
        console.error('Error updating appointment:', error);
        return { success: false, error: 'Failed to update appointment' };
    }
}

export async function rescheduleAppointmentAction(
    id: string,
    newDate: string,
    newTime: string
): Promise<ApiResponse<Appointment>> {
    try {
        // Check new slot availability
        const slots = getAvailableSlots(newDate);
        const selectedSlot = slots.find(s => s.time === newTime);
        if (!selectedSlot?.available) {
            return { success: false, error: 'Selected time slot is not available' };
        }

        const updated = updateAppointment(id, { date: newDate, time: newTime, status: 'pending' });
        if (!updated) {
            return { success: false, error: 'Appointment not found' };
        }

        return { success: true, data: updated as unknown as Appointment };
    } catch (error) {
        console.error('Error rescheduling appointment:', error);
        return { success: false, error: 'Failed to reschedule appointment' };
    }
}

export async function cancelAppointmentAction(id: string): Promise<ApiResponse<null>> {
    try {
        const updated = updateAppointment(id, { status: 'cancelled' });
        if (!updated) {
            return { success: false, error: 'Appointment not found' };
        }
        return { success: true, message: 'Appointment cancelled successfully' };
    } catch (error) {
        console.error('Error cancelling appointment:', error);
        return { success: false, error: 'Failed to cancel appointment' };
    }
}
