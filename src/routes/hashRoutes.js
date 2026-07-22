import { Router } from 'express';
import { hashEmail, verifyEmailHash } from '../services/hashService.js';
import validateEmailFormat from '../middleware/validateEmailFormat.js';

const router = Router();

router.post('/', validateEmailFormat, (req, res) => {
    const { email } = req.body;
    const hash = hashEmail(email);

    res.json({
        hash
    });
});

router.post('/verify', validateEmailFormat, (req, res) => {
    const { email, hash } = req.body;

    if (!hash) {
        return res.status(400).json({
            error: "The 'hash' field is required."
        });
    }

    const match = verifyEmailHash(email, hash);

    res.json({
        match
    });
});

export default router;
