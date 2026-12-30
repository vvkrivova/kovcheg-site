import pricesData from './prices.json';

export type PriceCategoryId =
  | 'popular'
  | 'all'
  | 'consultations'
  | 'detox'
  | 'rehab'
  | 'diagnostics';

export type ConcretePriceCategory = Exclude<PriceCategoryId, 'all' | 'popular'>;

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
  featured?: boolean;
  isFree?: boolean;
  popular?: boolean;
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

export const PRICE_ITEMS: PriceItem[] = pricesData.items.map((item, idx) => {
  const category = VALID_CATEGORIES.has(item.category as ConcretePriceCategory)
    ? (item.category as ConcretePriceCategory)
    : 'consultations';
  return {
    id: item.id?.trim() || `price-item-${idx + 1}`,
    category,
    name: item.name,
    price: item.price,
    duration: item.duration?.trim() || '—',
    includes: item.includes?.trim() || '—',
    featured: Boolean(item.featured),
    isFree: Boolean(item.isFree),
    popular: Boolean(item.popular),
  };
});
