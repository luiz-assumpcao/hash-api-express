import crypto from 'crypto';

export function hashValue(value) {
    return crypto.createHash('sha256').update(value).digest('hex');
}

// Normalize before hashing: emails are case-insensitive in practice,
// so this ensures the same inbox always produces the same hash.
export function hashEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();

    return hashValue(normalizedEmail);
}

// Only the incoming hash is normalized here, not the value; this tolerates
// formatting differences in the hex string itself, not in the original data being hashed.
export function verifyHash(value, hash) {
    const calculatedHash = hashValue(value);

    return calculatedHash === hash.trim().toLowerCase();
}
