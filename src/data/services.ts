export interface HomeServiceCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  price: string;
  href: string;
  featured?: boolean;
}

export const HOME_SERVICES: HomeServiceCard[] = [
  {
    id: 'rehab',
    eyebrow: 'Основная программа',
    title: '14-дневная программа реабилитации от алкоголизма и наркомании',
    description:
      'Стационар: ежедневные занятия с психологом, групповая терапия, круглосуточное наблюдение.',
    price: '126 000 ₽',
    href: '/rehab',
    featured: true,
  },
  {
    id: 'detox',
    eyebrow: '1–10 дней',
    title: 'Вывод из запоя',
    description: 'Амбулаторно или в стационаре.',
    price: 'от 5 000 ₽',
    href: '/detox',
  },
  {
    id: 'consultations',
    eyebrow: 'Очно и онлайн',
    title: 'Консультации',
    description: 'Консультация психиатра-нарколога или психолога.',
    price: '3 500 ₽',
    href: '/consultations',
  },
  {
    id: 'group-therapy',
    eyebrow: 'Раз в неделю',
    title: 'Групповая терапия',
    description:
      'Групповая терапия с врачом психиатром-наркологом после выписки, группа для близких.',
    price: 'от 1 500 ₽',
    href: '/consultations#groups',
  },
  {
    id: 'drug-test',
    eyebrow: 'Для детей и взрослых',
    title: 'Тестирование на наркотики',
    description: 'Проверка на содержание веществ в крови.',
    price: '2 500 ₽',
    href: '/drug-test',
  },
];
