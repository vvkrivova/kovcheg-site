import siteData from './site.json';

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
}

function normalizeTel(phoneTel: string | undefined, phoneDisplay: string): string {
  const raw = (phoneTel || phoneDisplay).replace(/[^\d+]/g, '');
  if (!raw) return 'tel:+79178188702';
  return raw.startsWith('tel:') ? raw : `tel:${raw}`;
}

export const SITE = {
  brand: siteData.brand,
  legalName: siteData.legalName,
  shortLegalName: siteData.shortLegalName,
  city: siteData.city,
  address: siteData.address,
  fullAddress: siteData.fullAddress,
  coordinates: siteData.coordinates,
  yandexMapsUrl: siteData.yandexMapsUrl,
  yandexMapEmbedUrl: siteData.yandexMapEmbedUrl,
  yandexReviewsWidgetUrl: siteData.yandexReviewsWidgetUrl,
  prodoctorovLpuId: siteData.prodoctorovLpuId,
  prodoctorovUrl: siteData.prodoctorovUrl,
  prodoctorovRateUrl: siteData.prodoctorovRateUrl,
  prodoctorovWidgetApiUrl: siteData.prodoctorovWidgetApiUrl,
  phoneDisplay: siteData.phoneDisplay,
  phoneHref: normalizeTel(siteData.phoneTel, siteData.phoneDisplay),
  phoneCaption: siteData.phoneCaption,
  email: siteData.email,
  clinicHoursShort: siteData.clinicHoursShort,
  clinicHoursNote: `Клиника: ${siteData.clinicHoursShort} · Телефон: круглосуточно`,
  inn: siteData.inn,
  ogrn: siteData.ogrn,
  licenseNumber: siteData.licenseNumber,
  licenseFull: siteData.licenseFull,
  licenseShort: siteData.licenseShort,
  foundedYear: siteData.foundedYear,
  yandexRating: siteData.yandexRating,
  chiefDoctorExperience: siteData.chiefDoctorExperience,
  preiskurantDate: siteData.preiskurantDate,
  disclaimer: siteData.disclaimer,
  paymentNote: siteData.paymentNote,
  messengers: siteData.messengers.map((m) => {
    const href = m.href?.trim() || '/contacts';
    return {
      label: m.label,
      href,
      pending: href === '/contacts',
    };
  }),
  socials: siteData.socials.map((s) => {
    const href = s.href?.trim() || '/contacts';
    return {
      id: s.id,
      label: s.label,
      description: s.description,
      href,
      pending: href === '/contacts',
    };
  }),
} as const;

export const MAIN_NAV: NavItem[] = [
  {
    label: 'Лечение',
    href: '/rehab',
    children: [
      { label: 'Программа реабилитации, 14 дней', href: '/rehab' },
      { label: 'Вывод из запоя', href: '/detox' },
      { label: 'Консультации и групповая терапия', href: '/consultations' },
      { label: 'Что делать при срыве', href: '/relapse' },
      { label: 'Тестирование на наркотики', href: '/drug-test' },
      { label: 'Услуги для бизнеса', href: '/business' },
    ],
  },
  { label: 'Близким', href: '/relatives' },
  { label: 'Цены', href: '/prices' },
  { label: 'Врачи', href: '/team' },
  {
    label: 'О центре',
    href: '/about',
    children: [
      { label: 'О центре «Ковчег»', href: '/about' },
      { label: 'Сведения и лицензия', href: '/legal' },
      { label: 'Отзывы пациентов', href: '/reviews' },
      { label: 'Вопросы и ответы', href: '/faq' },
      { label: 'Вакансии', href: '/vacancies' },
    ],
  },
  { label: 'Контакты', href: '/contacts' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Сведения о медицинской организации', href: '/legal' },
  { label: 'Политика обработки персональных данных', href: '/legal#privacy' },
] as const;
