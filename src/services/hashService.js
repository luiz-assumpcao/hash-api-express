import crypto from 'crypto';

export function hashEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();

    return crypto.createHash('sha256').update(normalizedEmail).digest('hex');
}

export function verifyEmailHash(email, hash) {
    const calculatedHash = hashEmail(email);

    return calculatedHash === hash.trim().toLowerCase();
}
