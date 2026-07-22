import crypto from 'crypto';

export function hashValue(value) {
    return crypto.createHash('sha256').update(value).digest('hex');
}

export function hashEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();

    return hashValue(normalizedEmail);
}

export function verifyHash(value, hash) {
    const calculatedHash = hashValue(value);

    return calculatedHash === hash.trim().toLowerCase();
}
