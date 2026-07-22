export default function authMiddleware(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization) {
        console.warn(`[${new Date().toISOString()}] Authentication failed: missing authorization header.`);
        return res.status(401).json({
            error: 'Authorization header is missing.'
        });
    }

    const [scheme, apiKey] = authorization.trim().split(/\s+/);

    if (scheme !== 'ApiKey') {
        console.warn(`[${new Date().toISOString()}] Authentication failed: invalid authorization scheme.`);
        return res.status(401).json({
            error: 'Invalid authorization scheme. Expected "ApiKey".'
        });
    }

    if (apiKey !== process.env.API_KEY) {
        console.warn(`[${new Date().toISOString()}] Authentication failed: invalid API key.`);
        return res.status(401).json({
            error: 'Invalid API Key.'
        });
    }

    console.log(`[${new Date().toISOString()}] Authentication successful.`);
    next();
}
