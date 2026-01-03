// IMAP Email Service Abstraction
// In production, replace with real IMAP/SMTP implementation

export interface EmailMessage {
    id: string;
    from: string;
    to: string;
    subject: string;
    body: string;
    date: string;
    read: boolean;
    tags: string[];
}

// Simulated inbox (in-memory)
const inbox: Map<string, EmailMessage> = new Map();
const sentEmails: Map<string, EmailMessage> = new Map();

/**
 * Simulated IMAP fetch - in production, connect to real IMAP server
 */
export async function fetchInbox(): Promise<EmailMessage[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 100));
    return Array.from(inbox.values()).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

/**
 * Mark email as read
 */
export async function markAsRead(id: string): Promise<boolean> {
    const email = inbox.get(id);
    if (email) {
        email.read = true;
        return true;
    }
    return false;
}

/**
 * Tag email for categorization
 */
export async function tagEmail(id: string, tag: string): Promise<boolean> {
    const email = inbox.get(id);
    if (email) {
        if (!email.tags.includes(tag)) {
            email.tags.push(tag);
        }
        return true;
    }
    return false;
}

/**
 * Send email via SMTP
 * In production, use nodemailer with real SMTP credentials
 */
export async function sendEmail(
    to: string,
    subject: string,
    body: string,
    options?: {
        from?: string;
        replyTo?: string;
    }
): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
        // Simulate sending
        await new Promise((resolve) => setTimeout(resolve, 200));

        const id = `sent-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const email: EmailMessage = {
            id,
            from: options?.from || 'noreply@medicare.in',
            to,
            subject,
            body,
            date: new Date().toISOString(),
            read: true,
            tags: ['sent'],
        };

        sentEmails.set(id, email);

        console.log(`[EMAIL] Sent to ${to}: ${subject}`);
        return { success: true, messageId: id };
    } catch (error) {
        console.error('[EMAIL] Failed to send:', error);
        return { success: false, error: 'Failed to send email' };
    }
}

/**
 * Get sent emails
 */
export async function getSentEmails(): Promise<EmailMessage[]> {
    return Array.from(sentEmails.values()).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}
