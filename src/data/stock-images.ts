/** Verified Unsplash URLs (return 200) for dev/seed fallbacks */
const q = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const STOCK_IMAGES = {
  saree: q("photo-1610030469983-98e550d6193c"),
  lehenga: q("photo-1594633312681-425c7b97ccd1"),
  suit: q("photo-1566174053879-31528523f8ae"),
  kurti: q("photo-1490481651871-ab68de25d43d"),
  dupatta: q("photo-1515372039744-b8f02a3ae446"),
  hero: q("photo-1610030469983-98e550d6193c", 1400),
  festive: q("photo-1594633312681-425c7b97ccd1", 1600),
  portrait1: q("photo-1490481651871-ab68de25d43d", 600),
  portrait2: q("photo-1515372039744-b8f02a3ae446", 600),
  portrait3: q("photo-1566174053879-31528523f8ae", 600),
} as const;
