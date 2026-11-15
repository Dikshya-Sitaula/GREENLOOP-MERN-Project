import { Router } from 'express';
import mongoose from 'mongoose';
import { ok } from '../utils/http.js';
import authRoutes from './auth.js';
import metaRoutes from './meta.js';

const router = Router();

router.get('/health', (req, res) =>
  ok(res, { status: 'up', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected', time: new Date() })
);

router.use('/auth', authRoutes);
router.use('/meta', metaRoutes);

export default router;
