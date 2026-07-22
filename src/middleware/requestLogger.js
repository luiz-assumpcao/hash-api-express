export default function requestLogger(req, res, next) {
    const start = Date.now();

    // Logging happens inside 'finish' because res.statusCode only holds
    // its final value once the response has actually been sent.
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
    });

    next();
}
