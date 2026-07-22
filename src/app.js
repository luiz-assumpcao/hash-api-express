import dotenv from 'dotenv';
import express from 'express';

import authMiddleware from './middleware/authMiddleware.js';
import requestLogger from './middleware/requestLogger.js';
import hashRoutes from './routes/hashRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());

// requestLogger runs before authMiddleware so failed auth attempts are
// still logged, not just successful requests.
app.use(requestLogger);
app.use(authMiddleware);

app.use('/hash', hashRoutes);

const PORT = process.env.PORT || 2999;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
