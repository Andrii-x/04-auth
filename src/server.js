import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { errors } from 'celebrate';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import { notesRoutes } from './routes/notesRoutes.js';
import { connectMongoDB } from './db/connectMongoDB.js';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';

const app = express();
app.use(logger);
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || false, credentials: true }));
app.use(cookieParser());

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/notes', notesRoutes);
app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

const port = process.env.PORT || 3000;

try {
  await connectMongoDB();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exitCode = 1;
}