// Single source of truth for marketplace vocabularies and per-category assumptions.
// Used by models (enums), services (score, impact) and exposed to the client via /api/meta.

export const CITIES = ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara'];
export const CONDITIONS = ['New', 'Like new', 'Good', 'Fair', 'Needs repair'];
export const TYPES = ['sell', 'swap', 'donate', 'repair'];
export const ACTIONS = TYPES;

export const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// longevity 0–25, repairability 0–15, demand 0–15 (circularity inputs)
// avgKg = typical item weight, avgValue = typical NPR value (impact estimates)
export const CATEGORIES = {
  Electronics: { slug: 'electronics', longevity: 17, repairability: 13, demand: 15, avgKg: 1.6, avgValue: 18000, cover: unsplash('1550009158-9ebf69173e03') },
  Books: { slug: 'books', longevity: 22, repairability: 6, demand: 12, avgKg: 0.5, avgValue: 450, cover: unsplash('1512820790803-83ca734da794') },
  Furniture: { slug: 'furniture', longevity: 25, repairability: 14, demand: 12, avgKg: 16, avgValue: 9000, cover: unsplash('1555041469-a586c61ea9bc') },
  Fashion: { slug: 'fashion', longevity: 12, repairability: 10, demand: 13, avgKg: 0.8, avgValue: 1800, cover: unsplash('1490481651871-ab68de25d43d') },
  'Home Appliances': { slug: 'home-appliances', longevity: 20, repairability: 15, demand: 13, avgKg: 9, avgValue: 12000, cover: unsplash('1626806787461-102c1bfaaea1') },
  'Student Items': { slug: 'student-items', longevity: 15, repairability: 8, demand: 14, avgKg: 1.2, avgValue: 1500, cover: unsplash('1553062407-98eeb64c6a62') },
  Sports: { slug: 'sports', longevity: 18, repairability: 11, demand: 11, avgKg: 4, avgValue: 5000, cover: unsplash('1485965120184-e220f721d03e') },
  Kids: { slug: 'kids', longevity: 14, repairability: 8, demand: 15, avgKg: 1.5, avgValue: 1200, cover: unsplash('1596461404969-9ae70f2830c1') },
};

export const CATEGORY_NAMES = Object.keys(CATEGORIES);
