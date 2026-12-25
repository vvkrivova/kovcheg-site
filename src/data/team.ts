export type SpecialistGroup = 'doctors' | 'psychologists' | 'consultants' | 'nursing';

export interface SpecialistGroupMeta {
  id: SpecialistGroup;
  title: string;
  anchor: string;
  badge: string;
}

export const SPECIALIST_GROUPS: SpecialistGroupMeta[] = [
  { id: 'doctors', title: 'Врачи', anchor: 'doctors', badge: 'Врач' },
  { id: 'psychologists', title: 'Психологи', anchor: 'psychologists', badge: 'Психолог' },
  { id: 'consultants', title: 'Консультанты', anchor: 'consultants', badge: 'Консультант' },
  { id: 'nursing', title: 'Медицинский персонал', anchor: 'nursing', badge: 'Медицинский персонал' },
];

export interface Specialist {
  slug: string;
  index: string;
  initials: string;
  photo: string;
  photoClass?: string;
  shortName: string;
  fullName: string;
  role: string;
  badge?: string;
  experience?: string;
  experienceValue?: string;
  hours?: string;
  group: SpecialistGroup;
  featuredOnHome?: boolean;
  documents?: string[];
  documentsLinkLabel?: string;
}

export const SPECIALISTS: Specialist[] = [
  {
    slug: 'golomazov',
    index: '01',
    initials: 'А. В. Г.',
    photo: '/images/doctors/golomazov.jpg',
    photoClass: 'object-[50%_12%]',
    shortName: 'Голомазов А. В.',
    fullName: 'Голомазов Александр Владимирович',
    role: 'Главный врач, психиатр-нарколог, психотерапевт',
    badge: 'Главный врач',
    experience: 'стаж 47 лет',
    experienceValue: '47 лет',
    hours: '12:00–17:00',
    group: 'doctors',
    featuredOnHome: true,
    documentsLinkLabel: 'Диплом и сертификаты',
    documents: [
      'Диплом врача',
      'Сертификат по психиатрии-наркологии, 2020',
      'Сертификат, 2022 (лист 1)',
      'Сертификат, 2022 (лист 2)',
    ],
  },
  {
    slug: 'berezhnaya',
    index: '02',
    initials: 'И. Б.',
    photo: '/images/doctors/berezhnaya.jpg',
    photoClass: 'object-[50%_18%]',
    shortName: 'Бережная Ирина',
    fullName: 'Бережная Ирина',
    role: 'Психолог',
    experience: 'стаж 12 лет',
    experienceValue: '12 лет',
    hours: '09:00–15:00',
    group: 'psychologists',
    featuredOnHome: true,
    documentsLinkLabel: 'Документы',
    documents: ['Документы об образовании и квалификации'],
  },
  {
    slug: 'yakovlev',
    index: '03',
    initials: 'А. Я.',
    photo: '/images/doctors/yakovlev.jpg',
    photoClass: 'object-[50%_16%]',
    shortName: 'Яковлев Алексей',
    fullName: 'Яковлев Алексей',
    role: 'Клинический психолог',
    experience: 'стаж 8 лет',
    experienceValue: '8 лет',
    group: 'psychologists',
    featuredOnHome: true,
    documentsLinkLabel: 'Диплом и удостоверение',
    documents: ['Диплом о высшем образовании', 'Удостоверение о повышении квалификации'],
  },
  {
    slug: 'chernopyatov',
    index: '04',
    initials: 'Ю. Ч.',
    photo: '/images/doctors/chernopyatov.jpg',
    photoClass: 'object-[50%_16%]',
    shortName: 'Чернопятов Юрий',
    fullName: 'Чернопятов Юрий',
    role: 'Психолог',
    group: 'psychologists',
  },
  {
    slug: 'frolova',
    index: '05',
    initials: 'В. Ф.',
    photo: '/images/doctors/frolova.jpg',
    photoClass: 'object-[50%_18%]',
    shortName: 'Фролова Виктория',
    fullName: 'Фролова Виктория',
    role: 'Психолог',
    group: 'psychologists',
  },
  {
    slug: 'shuvalova',
    index: '06',
    initials: 'А. Ш.',
    photo: '/images/doctors/shuvalova.jpg',
    photoClass: 'object-[50%_16%]',
    shortName: 'Шувалова Анна',
    fullName: 'Шувалова Анна',
    role: 'Консультант',
    group: 'consultants',
  },
  {
    slug: 'kholmyanskaya',
    index: '07',
    initials: 'А. Х.',
    photo: '/images/doctors/kholmyanskaya.jpg',
    photoClass: 'object-[50%_16%]',
    shortName: 'Холмянская Анна',
    fullName: 'Холмянская Анна',
    role: 'Консультант',
    experience: 'стаж 10 лет',
    experienceValue: '10 лет',
    group: 'consultants',
  },
  {
    slug: 'gushchin',
    index: '08',
    initials: 'М. Г.',
    photo: '/images/doctors/gushchin.jpg',
    photoClass: 'object-[50%_14%]',
    shortName: 'Гущин Максим',
    fullName: 'Гущин Максим',
    role: 'Консультант',
    experience: 'стаж 10 лет',
    experienceValue: '10 лет',
    group: 'consultants',
  },
  {
    slug: 'oreshin',
    index: '09',
    initials: 'С. О.',
    photo: '/images/doctors/oreshin.jpg',
    photoClass: 'object-[50%_18%]',
    shortName: 'Орешин Сергей',
    fullName: 'Орешин Сергей',
    role: 'Консультант',
    group: 'consultants',
  },
  {
    slug: 'lifanova',
    index: '10',
    initials: 'И. Л.',
    photo: '/images/doctors/lifanova.jpg',
    photoClass: 'object-[50%_18%]',
    shortName: 'Лифанова Ирина Александровна',
    fullName: 'Лифанова Ирина Александровна',
    role: 'Старшая медсестра',
    experience: 'стаж 35 лет',
    experienceValue: '35 лет',
    group: 'nursing',
  },
];

export const HOME_SPECIALISTS = SPECIALISTS.filter((s) => s.featuredOnHome);

export function getSpecialistBadge(specialist: Specialist): string {
  if (specialist.badge) return specialist.badge;
  return SPECIALIST_GROUPS.find((g) => g.id === specialist.group)?.badge ?? 'Специалист';
}
