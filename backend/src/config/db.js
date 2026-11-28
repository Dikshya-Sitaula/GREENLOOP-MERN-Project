import mongoose from 'mongoose';
import { env } from './env.js';

const cached = globalThis.__greenloopMongoose || (globalThis.__greenloopMongoose = { conn: null, promise: null });

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set('strictQuery', true);
    cached.promise = mongoose
      .connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 })
      .then((m) => {
        console.log(`✓ MongoDB connected (${m.connection.name})`);
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    console.error('\n✗ Could not connect to MongoDB.');
    console.error('  Is MongoDB running? Check MONGO_URI in backend/.env or Vercel Environment Variables');
    console.error(`  MONGO_URI = ${env.mongoUri}`);
    console.error(`  Reason: ${err.message}\n`);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    throw err;
  }
}
