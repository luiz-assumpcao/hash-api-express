import { Router } from 'express';
import { hashValue, hashEmail, verifyHash } from '../services/hashService.js';
import validateEmailFormat from '../middleware/validateEmailFormat.js';

const router = Router();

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

router.post('/email', validateEmailFormat, (req, res) => {
    const { email } = req.body;

    const hash = hashEmail(email);

    res.json({
        hash
    });
});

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
