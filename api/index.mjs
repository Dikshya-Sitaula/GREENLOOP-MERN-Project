import app from '../backend/src/app.js';
import { connectDB } from '../backend/src/config/db.js';
import { seedCategories } from '../backend/src/services/categoryService.js';
import { seedIfEmpty } from '../backend/src/seed/seed.js';

let initPromise = null;

async function ensureReady() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDB();
      await seedCategories();
      await seedIfEmpty();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export default async function handler(req, res) {
  await ensureReady();
  return app(req, res);
}
