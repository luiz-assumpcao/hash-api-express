import { Router } from 'express';
import { hashEmail, verifyEmailHash } from '../services/hashService.js';

const router = Router();

router.post('/', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "The 'email' field is required."
        });
    }

    const hash = hashEmail(email);

    res.json({
        hash
    });
});

router.post('/verify', (req, res) => {
    const { email, hash } = req.body;

    if (!email || !hash) {
        return res.status(400).json({
            error: "The 'email' and 'hash' fields are required."
        });
    }

    const match = verifyEmailHash(email, hash);

    res.json({
        match
    });
});

export default router;
