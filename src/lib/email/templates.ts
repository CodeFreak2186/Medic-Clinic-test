// Email Templates for the clinic
import type { Appointment } from '@/types';

function formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function formatTime(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
}

/**
 * Appointment Confirmation Email
 */
export function appointmentConfirmationTemplate(appointment: {
    patientName: string;
    patientEmail: string;
    date: string;
    time: string;
    id: string;
}): { subject: string; body: string } {
    return {
        subject: `Appointment Confirmed - MediCare Clinic`,
        body: `
Dear ${appointment.patientName},

Your appointment has been successfully booked at MediCare Clinic.

📅 Date: ${formatDate(appointment.date)}
🕐 Time: ${formatTime(appointment.time)}
📍 Location: 123 Medical Plaza, Sector 15, Mumbai

Confirmation ID: ${appointment.id}

Important Instructions:
• Please arrive 15 minutes before your scheduled time
• Bring any previous medical records or reports
• Wear a mask and follow COVID-19 protocols

Need to reschedule or cancel?
Reply to this email or call us at +91 98765 43210

Thank you for choosing MediCare.

Best regards,
MediCare Clinic Team
contact@medicare.in
+91 98765 43210
    `.trim(),
    };
}

/**
 * Appointment Reminder Email (24 hours before)
 */
export function appointmentReminderTemplate(appointment: {
    patientName: string;
    date: string;
    time: string;
    id: string;
}): { subject: string; body: string } {
    return {
        subject: `Reminder: Your Appointment Tomorrow - MediCare Clinic`,
        body: `
Dear ${appointment.patientName},

This is a friendly reminder about your upcoming appointment at MediCare Clinic.

📅 Date: ${formatDate(appointment.date)}
🕐 Time: ${formatTime(appointment.time)}
📍 Location: 123 Medical Plaza, Sector 15, Mumbai

Confirmation ID: ${appointment.id}

Preparation Checklist:
✓ Arrive 15 minutes early
✓ Bring valid ID proof
✓ Carry previous medical records (if any)
✓ List of current medications
✓ Wear a mask

Can't make it?
Please let us know at least 2 hours in advance by calling +91 98765 43210

See you tomorrow!

Best regards,
MediCare Clinic Team
    `.trim(),
    };
}

/**
 * Appointment Cancellation Email
 */
export function appointmentCancellationTemplate(appointment: {
    patientName: string;
    date: string;
    time: string;
    id: string;
    reason?: string;
}): { subject: string; body: string } {
    return {
        subject: `Appointment Cancelled - MediCare Clinic`,
        body: `
Dear ${appointment.patientName},

Your appointment at MediCare Clinic has been cancelled.

Cancelled Appointment Details:
📅 Date: ${formatDate(appointment.date)}
🕐 Time: ${formatTime(appointment.time)}
Confirmation ID: ${appointment.id}
${appointment.reason ? `Reason: ${appointment.reason}` : ''}

Would you like to reschedule?
Book a new appointment at https://medicare.in/appointment or call us at +91 98765 43210

We apologize for any inconvenience caused.

Best regards,
MediCare Clinic Team
contact@medicare.in
    `.trim(),
    };
}

/**
 * Appointment Status Update Email
 */
export function appointmentStatusUpdateTemplate(appointment: {
    patientName: string;
    date: string;
    time: string;
    id: string;
    status: string;
}): { subject: string; body: string } {
    const statusMessages: Record<string, string> = {
        confirmed: 'Your appointment has been confirmed by the doctor.',
        completed: 'Thank you for visiting MediCare Clinic. We hope you had a great experience!',
        'no-show': 'We noticed you missed your scheduled appointment. Please reschedule at your convenience.',
    };

    return {
        subject: `Appointment Update: ${appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)} - MediCare Clinic`,
        body: `
Dear ${appointment.patientName},

${statusMessages[appointment.status] || 'Your appointment status has been updated.'}

Appointment Details:
📅 Date: ${formatDate(appointment.date)}
🕐 Time: ${formatTime(appointment.time)}
📋 Status: ${appointment.status.toUpperCase()}
Confirmation ID: ${appointment.id}

Questions? Contact us at +91 98765 43210 or reply to this email.

Best regards,
MediCare Clinic Team
    `.trim(),
    };
}
