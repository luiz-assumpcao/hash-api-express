import { Router } from 'express';
import { hashValue, hashEmail, verifyHash } from '../services/hashService.js';
import { isValidEmail } from '../validators/emailValidator.js';

const router = Router();

// No format validation by design: this endpoint hashes any raw value as-is.
router.post('/raw', (req, res) => {
    const { value } = req.body;

    if (!value) {
        return res.status(400).json({
            error: "The 'value' field is required."
        });
    }

    const hash = hashValue(value);

    res.json({
        hash
    });
});

router.post('/email', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "The 'email' field is required."
        });
    }

    if (!isValidEmail(email)) {
        return res.status(400).json({
            error: 'The provided value is not a valid email address.'
        });
    }

    const hash = hashEmail(email);

    res.json({
        hash
    });
});

// Generic by design: compares a raw value against a hash, with no
// assumption about the original data's format.
router.post('/verify', (req, res) => {
    const { value, hash } = req.body;

    if (!value || !hash) {
        return res.status(400).json({
            error: "The 'value' and 'hash' fields are required."
        });
    }

    const match = verifyHash(value, hash);

    res.json({
        match
    });
});

export default router;
