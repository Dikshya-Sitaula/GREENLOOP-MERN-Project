import { Router } from 'express';
import mongoose from 'mongoose';
import { ok } from '../utils/http.js';

const router = Router();

router.get('/health', (req, res) =>
  ok(res, { status: 'up', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected', time: new Date() })
);

export default router;
