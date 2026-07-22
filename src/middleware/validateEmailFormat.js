const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function validateEmailFormat(req, res, next) {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            error: "The 'email' field is required."
        });
    }

    if (!EMAIL_REGEX.test(email.trim())) {
        return res.status(400).json({
            error: 'The provided value is not a valid email address.'
        });
    }

    next();
}
