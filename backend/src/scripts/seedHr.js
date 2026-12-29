import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import HrUser from '../models/HrUser.js';

dotenv.config();

const DEFAULT_EMAIL = process.env.SEED_HR_EMAIL || 'hr@tycia.org';
const DEFAULT_PASSWORD = process.env.SEED_HR_PASSWORD || 'TyciaHR@2026';
const DEFAULT_NAME = process.env.SEED_HR_NAME || 'TYCIA HR Admin';

async function seed() {
  await connectDB(process.env.MONGODB_URI);

  const existing = await HrUser.findOne({ email: DEFAULT_EMAIL });
  if (existing) {
    console.log(`HR user already exists: ${existing.email}`);
  } else {
    const user = await HrUser.create({
      name: DEFAULT_NAME,
      email: DEFAULT_EMAIL,
      password: DEFAULT_PASSWORD,
      role: 'admin',
    });
    console.log(`Created HR admin user: ${user.email} (password: ${DEFAULT_PASSWORD})`);
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
