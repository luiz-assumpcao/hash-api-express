export default function authMiddleware(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            error: 'Authorization header is missing.'
        });
    }

    const [scheme, apiKey] = authorization.trim().split(/\s+/);

    if (scheme !== 'ApiKey') {
        return res.status(401).json({
            error: 'Invalid authorization scheme. Expected "ApiKey".'
        });
    }

    if (apiKey !== process.env.API_KEY) {
        return res.status(401).json({
            error: 'Invalid API Key.'
        });
    }

    next();
}
