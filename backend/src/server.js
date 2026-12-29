import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import multer from 'multer';

import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { archiveExpiredJobs } from './services/archiveService.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded job images statically
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'tycia-careers-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/uploads', uploadRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

// Central error handler
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: errors.join(' '), errors });
  }
  const status = err.statusCode || 500;
  return res.status(status).json({
    message: err.message || 'Internal server error.',
  });
});

async function start() {
  await connectDB(process.env.MONGODB_URI);

  // Run auto-archive on startup and then every hour
  const archivedOnBoot = await archiveExpiredJobs();
  if (archivedOnBoot > 0) {
    console.log(`Archived ${archivedOnBoot} expired job(s) on startup.`);
  }

  cron.schedule('0 * * * *', async () => {
    try {
      const count = await archiveExpiredJobs();
      if (count > 0) {
        console.log(`[Cron] Archived ${count} expired job(s).`);
      }
    } catch (err) {
      console.error('[Cron] Failed to archive expired jobs:', err);
    }
  });

  app.listen(PORT, () => {
    console.log(`Careers backend listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
