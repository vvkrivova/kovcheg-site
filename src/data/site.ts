export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; note?: string }[];
}

export const SITE = {
  brand: 'Ковчег',
  legalName: 'ООО «Медицинский реабилитационный центр „Ковчег“»',
  shortLegalName: 'ООО МРЦ «Ковчег»',
  city: 'Самара',
  address: 'Самара, Ветлужский переулок, 3',
  fullAddress: '443045, г. Самара, Ветлужский переулок, 3',
  coordinates: '53.206° N, 50.191° E',
  yandexMapsUrl: 'https://yandex.com/maps/-/CXtQZAjv',
  yandexMapEmbedUrl: 'https://yandex.com/map-widget/v1/?z=16&ol=biz&oid=4950354513&lang=ru_RU',
  yandexReviewsWidgetUrl: 'https://yandex.ru/maps-reviews-widget/4950354513?comments',
  prodoctorovLpuId: '11489',
  prodoctorovUrl: 'https://prodoctorov.ru/samara/lpu/11489-kovcheg/#otzivi',
  prodoctorovRateUrl: 'https://prodoctorov.ru/new/rate/lpu/11489/',
  prodoctorovWidgetApiUrl: 'https://prodoctorov.ru/api/share/widget/lpu/11489/big/',
  phoneDisplay: '+7 (917) 818-87-02',
  phoneHref: 'tel:+79178188702',
  phoneCaption: 'звоните круглосуточно',
  email: 'mrc.kovcheg.samara@yandex.ru',
  clinicHoursShort: 'с 9:00 до 22:00, ежедневно',
  clinicHoursNote: 'Клиника: с 9:00 до 22:00, ежедневно · Телефон: круглосуточно',
  // Реквизиты со страницы «Сведения» (утверждено вариантом 3А; подлежат финальной сверке владельцем)
  inn: '6318302420',
  ogrn: '1026301528483',
  licenseNumber: 'ЛО-63-01-003363',
  licenseFull: 'Лицензия № ЛО-63-01-003363 от 02.10.2015, выдана Министерством здравоохранения Самарской области',
  licenseShort: 'Лицензия Минздрава Самарской области № ЛО-63-01-003363',
  foundedYear: '1992',
  yandexRating: '4,9',
  chiefDoctorExperience: '47 лет',
  preiskurantDate: '1 августа 2026 года',
  disclaimer: 'Имеются противопоказания. Необходима консультация специалиста.',
  paymentNote: 'Оплатить можно наличными или банковской картой.',
  messengers: [
    { label: 'Telegram', href: '/contacts#contact-form', pending: true },
    { label: 'WhatsApp', href: '/contacts#contact-form', pending: true },
    { label: 'Max', href: '/contacts#contact-form', pending: true },
  ],
  socials: [
    {
      id: 'telegram',
      label: 'Telegram-канал',
      description: 'Статьи специалистов, памятки для семей и новости центра',
      href: '/contacts#contact-form',
      pending: true,
    },
    {
      id: 'vk',
      label: 'ВКонтакте',
      description: 'Официальное сообщество МРЦ «Ковчег»',
      href: '/contacts#contact-form',
      pending: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      description: 'Подкасты и видеоразборы главного врача',
      href: '/contacts#contact-form',
      pending: true,
    },
    {
      id: 'ok',
      label: 'Одноклассники',
      description: 'Полезные публикации и поддержка для родственников',
      href: '/contacts#contact-form',
      pending: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      description: 'Короткие ответы на частые вопросы о лечении',
      href: '/contacts#contact-form',
      pending: true,
    },
  ],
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
