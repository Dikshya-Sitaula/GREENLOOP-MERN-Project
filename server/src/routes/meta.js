import { Router } from 'express';
import { CATEGORIES, CITIES, CONDITIONS, TYPES } from '../services/catalog.js';
import Item from '../models/Item.js';
import { asyncHandler, ok } from '../utils/http.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const counts = await Item.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    const categories = Object.entries(CATEGORIES).map(([name, c]) => ({
      name,
      slug: c.slug,
      cover: c.cover,
      count: counts.find((x) => x._id === name)?.count || 0,
    }));
    ok(res, { cities: CITIES, conditions: CONDITIONS, types: TYPES, categories });
  })
);

export default router;
