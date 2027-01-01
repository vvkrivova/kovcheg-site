import siteData from './site.json';
import { sanitizeExternalUrl, sanitizeHref } from '../lib/url';

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
}

function normalizeTel(phoneTel: string | undefined, phoneDisplay: string): string {
  const source = (phoneTel?.trim() || phoneDisplay).replace(/[^\d+]/g, '');
  if (!source) return 'tel:+79178188702';
  const digitsOnly = source.replace(/\D/g, '');
  if (digitsOnly.length === 11 && digitsOnly.startsWith('8') && !source.startsWith('+')) {
    return `tel:+7${digitsOnly.slice(1)}`;
  }
  const withPlus = source.startsWith('+') ? source : `+${digitsOnly}`;
  return `tel:${withPlus}`;
}

export function splitEmail(email: string): { local: string; domain: string } | null {
  const trimmed = email.trim();
  const atIdx = trimmed.indexOf('@');
  if (atIdx <= 0 || atIdx >= trimmed.length - 1) return null;
  return {
    local: trimmed.slice(0, atIdx),
    domain: trimmed.slice(atIdx + 1),
  };
}

const rawEmail = (siteData.email ?? '').trim();

export const SITE = {
  brand: siteData.brand,
  legalName: siteData.legalName,
  shortLegalName: siteData.shortLegalName,
  city: siteData.city,
  address: siteData.address,
  fullAddress: siteData.fullAddress,
  coordinates: siteData.coordinates,
  yandexMapsUrl: sanitizeExternalUrl(siteData.yandexMapsUrl),
  yandexMapEmbedUrl: sanitizeExternalUrl(siteData.yandexMapEmbedUrl),
  yandexReviewsWidgetUrl: sanitizeExternalUrl(siteData.yandexReviewsWidgetUrl),
  prodoctorovLpuId: siteData.prodoctorovLpuId,
  prodoctorovUrl: sanitizeExternalUrl(siteData.prodoctorovUrl),
  prodoctorovRateUrl: sanitizeExternalUrl(siteData.prodoctorovRateUrl),
  prodoctorovWidgetApiUrl: sanitizeExternalUrl(siteData.prodoctorovWidgetApiUrl),
  phoneDisplay: siteData.phoneDisplay,
  phoneHref: normalizeTel(siteData.phoneTel, siteData.phoneDisplay),
  email: rawEmail,
  emailParts: splitEmail(rawEmail),
  clinicHoursShort: siteData.clinicHoursShort,
  clinicHoursNote: `Клиника: ${siteData.clinicHoursShort} · Телефон: круглосуточно`,
  inn: siteData.inn,
  ogrn: siteData.ogrn,
  licenseNumber: siteData.licenseNumber,
  licenseFull: siteData.licenseFull,
  foundedYear: siteData.foundedYear,
  yandexRating: siteData.yandexRating,
  preiskurantDate: siteData.preiskurantDate,
  disclaimer: siteData.disclaimer,
  messengers: (siteData.messengers ?? []).map((m) => {
    const safe = sanitizeHref(m.href, '/contacts/');
    return {
      label: m.label,
      href: safe.href,
      isExternal: safe.isExternal,
      pending: safe.href === '/contacts/',
    };
  }),
  socials: (siteData.socials ?? []).map((s) => {
    const safe = sanitizeHref(s.href, '/contacts/');
    return {
      id: (s.id ?? '').trim() || 'link',
      label: s.label,
      description: s.description,
      href: safe.href,
      isExternal: safe.isExternal,
      pending: safe.href === '/contacts/',
    };
  }),
} as const;

export const MAIN_NAV: NavItem[] = [
  {
    label: 'Лечение',
    href: '/rehab/',
    children: [
      { label: 'Программа реабилитации, 14 дней', href: '/rehab/' },
      { label: 'Вывод из запоя', href: '/detox/' },
      { label: 'Консультации и групповая терапия', href: '/consultations/' },
      { label: 'Что делать при срыве', href: '/relapse/' },
      { label: 'Тестирование на наркотики', href: '/drug-test/' },
      { label: 'Услуги для бизнеса', href: '/business/' },
    ],
  },
  { label: 'Близким', href: '/relatives/' },
  { label: 'Цены', href: '/prices/' },
  { label: 'Врачи', href: '/team/' },
  {
    label: 'О центре',
    href: '/about/',
    children: [
      { label: 'О центре «Ковчег»', href: '/about/' },
      { label: 'Сведения и лицензия', href: '/legal/' },
      { label: 'Отзывы пациентов', href: '/reviews/' },
      { label: 'Вопросы и ответы', href: '/faq/' },
      { label: 'Вакансии', href: '/vacancies/' },
    ],
  },
  { label: 'Контакты', href: '/contacts/' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Сведения о медицинской организации', href: '/legal/' },
  { label: 'Политика обработки персональных данных', href: '/legal/#privacy' },
] as const;
