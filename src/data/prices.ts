export type PriceCategoryId =
  | 'popular'
  | 'all'
  | 'consultations'
  | 'detox'
  | 'rehab'
  | 'diagnostics';

export interface PriceCategory {
  id: PriceCategoryId;
  label: string;
}

export interface PriceItem {
  id: string;
  category: Exclude<PriceCategoryId, 'all' | 'popular'>;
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

export const PRICE_ITEMS: PriceItem[] = [
  // Консультации и групповая терапия
  {
    id: 'phone-psychologist',
    category: 'consultations',
    name: 'Разговор с психологом по телефону',
    price: 'бесплатно',
    duration: '15 минут',
    includes: 'Расскажете о ситуации, психолог подскажет, с чего начать',
    isFree: true,
    popular: true,
  },
  {
    id: 'primary-consultation',
    category: 'consultations',
    name: 'Консультация психиатра-нарколога или психолога',
    price: '3 500 ₽',
    duration: '1–2 часа',
    includes: 'Разбор ситуации и план лечения. Очно или онлайн',
    popular: true,
  },
  {
    id: 'group-after-discharge',
    category: 'consultations',
    name: 'Групповая терапия с врачом психиатром-наркологом',
    price: '2 000 ₽ за занятие',
    duration: '3 часа, 1 раз в неделю',
    includes: 'Группа с врачом психиатром-наркологом после выписки',
  },
  {
    id: 'outpatient-program',
    category: 'consultations',
    name: 'Амбулаторная программа',
    price: '70 000 ₽',
    duration: '35 занятий, 2 раза в неделю',
    includes: 'Групповая терапия (КПТ) для адаптации человека к жизни без употребления',
  },
  {
    id: 'consultation-after-discharge',
    category: 'consultations',
    name: 'Консультация психиатра-нарколога после выписки',
    price: '5 000 ₽',
    duration: '—',
    includes: '—',
  },
  {
    id: 'relatives-group',
    category: 'consultations',
    name: 'Группа для близких',
    price: '1 500 ₽ за занятие',
    duration: '2 часа',
    includes: 'Реабилитация при созависимости, амбулаторно',
    popular: true,
  },
  {
    id: 'individual-psychotherapy',
    category: 'consultations',
    name: 'Индивидуальная психотерапия',
    price: '6 000 ₽',
    duration: '1–2 часа',
    includes: 'Персональная работа с психологом',
  },
  {
    id: 'family-psychotherapy',
    category: 'consultations',
    name: 'Семейная психотерапия',
    price: '7 000 ₽',
    duration: '1–2 часа',
    includes: 'Занятие для зависимого и его близких',
  },
  {
    id: 'intervention',
    category: 'consultations',
    name: 'Подготовка семьи к разговору о лечении (интервенция)',
    price: '7 000 ₽',
    duration: '1–2 часа',
    includes: 'Специалист готовит семью к разговору с близким о лечении',
  },

  // Вывод из запоя
  {
    id: 'detox-outpatient',
    category: 'detox',
    name: 'Вывод из запоя (амбулаторно)',
    price: '5 000 / 8 000 / 20 000 / 40 000 ₽',
    duration: '1 / 2 / 5 / 10 дней',
    includes: 'Осмотр нарколога, ЭКГ, пульсоксиметрия, анализы крови, капельницы',
    popular: true,
  },
  {
    id: 'detox-inpatient',
    category: 'detox',
    name: 'Вывод из запоя (в стационаре)',
    price: 'от 8 000 ₽ в сутки',
    duration: '1–10 дней',
    includes: 'То же и круглосуточное наблюдение. Палата на 6 мест, двухместная или «Люкс»',
    popular: true,
  },

  // Реабилитация
  {
    id: 'rehab-14-days',
    category: 'rehab',
    name: '14-дневная программа реабилитации от алкоголизма и наркомании',
    price: '126 000 ₽',
    duration: '14 дней',
    includes:
      'Консультация врача психиатра-нарколога, психолог каждый день, ежедневная групповая терапия, проживание и питание',
    featured: true,
    popular: true,
  },
  {
    id: 'rehab-day',
    category: 'rehab',
    name: 'Сутки реабилитации',
    price: '9 000 ₽',
    duration: '1 день',
    includes: 'Проживание, питание, терапевтическая программа',
  },
  {
    id: 'rehab-day-med',
    category: 'rehab',
    name: 'Сутки реабилитации с медикаментозным лечением',
    price: '15 000 ₽',
    duration: '1 день',
    includes: 'Медикаменты и сопровождение',
  },

  // Диагностика
  {
    id: 'drug-test',
    category: 'diagnostics',
    name: 'Тест на наркотики',
    price: '2 500 ₽',
    duration: '—',
    includes: 'Для детей и взрослых',
  },
  {
    id: 'analysis-pack',
    category: 'diagnostics',
    name: 'Пакет анализов',
    price: '15 000 ₽',
    duration: '—',
    includes: 'Общий анализ крови, эластометрия печени FibroScan, гепатограмма',
  },
];
