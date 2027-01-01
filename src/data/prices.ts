import pricesData from './prices.json';

export type PriceCategoryId =
  | 'all'
  | 'consultations'
  | 'detox'
  | 'rehab'
  | 'diagnostics';

export type ConcretePriceCategory = Exclude<PriceCategoryId, 'all'>;

export interface PriceCategory {
  id: PriceCategoryId;
  label: string;
}

export interface PriceItem {
  id: string;
  category: ConcretePriceCategory;
  name: string;
  price: string;
  duration: string;
  includes: string;
  isFree: boolean;
}

export interface DetoxOutpatientTier {
  period: string;
  price: string;
  note: string;
}

export interface DetoxInpatientTier {
  room: string;
  price: string;
}

export const PRICE_CATEGORIES: PriceCategory[] = [
  { id: 'all', label: 'Все услуги' },
  { id: 'consultations', label: 'Консультации и групповая терапия' },
  { id: 'detox', label: 'Вывод из запоя' },
  { id: 'rehab', label: 'Реабилитация' },
  { id: 'diagnostics', label: 'Диагностика' },
];

const VALID_CATEGORIES = new Set<ConcretePriceCategory>([
  'consultations',
  'detox',
  'rehab',
  'diagnostics',
]);

export const PRICE_ITEMS: PriceItem[] = (pricesData.items ?? []).map((item, idx) => {
  const category = VALID_CATEGORIES.has(item.category as ConcretePriceCategory)
    ? (item.category as ConcretePriceCategory)
    : 'consultations';
  const rawPrice = item.price.trim();
  const isFree = Boolean(item.isFree) || /^бесплатно\b/i.test(rawPrice);
  return {
    id: item.id?.trim() || `price-item-${idx + 1}`,
    category,
    name: item.name.trim(),
    price: rawPrice,
    duration: item.duration?.trim() || '—',
    includes: item.includes?.trim() || '—',
    isFree,
  };
});

export const ACTIVE_PRICE_CATEGORIES: PriceCategory[] = PRICE_CATEGORIES.filter(
  (cat) => cat.id === 'all' || PRICE_ITEMS.some((item) => item.category === cat.id),
);

export const PRICE_BY_ID: Record<string, PriceItem> = Object.fromEntries(
  PRICE_ITEMS.map((item) => [item.id, item]),
);

export function getPrice(id: string, fallback: string): string {
  return PRICE_BY_ID[id]?.price || fallback;
}

export function getPriceDuration(id: string, fallback: string): string {
  const dur = PRICE_BY_ID[id]?.duration;
  return dur && dur !== '—' ? dur : fallback;
}

export function formatPriceSentence(price: string): string {
  if (!price) return '';
  return price.charAt(0).toUpperCase() + price.slice(1);
}

export function extractBaseAmount(priceText: string, fallback: string): string {
  const match = priceText.match(/(\d[\d\s\u00A0]*)/);
  if (!match) return fallback;
  return `${match[1].trim()} ₽`;
}

export function extractFromPrice(priceText: string, fallback: string): string {
  const trimmed = priceText.trim();
  if (/^от\s+/i.test(trimmed)) return trimmed;
  const base = extractBaseAmount(trimmed, '');
  return base ? `от ${base}` : fallback;
}

export const DETOX_OUTPATIENT_PRICES: DetoxOutpatientTier[] = (pricesData.detoxOutpatient ?? []).map((row) => ({
  period: row.period.trim(),
  price: row.price.trim(),
  note: (row.note ?? '').trim(),
}));

export const DETOX_INPATIENT_PRICES: DetoxInpatientTier[] = (pricesData.detoxInpatient ?? []).map((row) => ({
  room: row.room.trim(),
  price: row.price.trim(),
}));
