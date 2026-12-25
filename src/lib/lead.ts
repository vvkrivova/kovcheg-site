export type ContactChannel = 'call' | 'telegram' | 'whatsapp';
export type SafeWindow = 'now' | 'morning' | 'text-only';

export interface LeadPayload {
  audience: 'relative' | 'self' | 'business';
  name: string;
  phone: string;
  subject: string;
  sourcePage: string;
  sourceTrigger?: string;
  consent: boolean;
  channel?: ContactChannel;
  safeWindow?: SafeWindow;
  allowTelegramUsername?: boolean;
}

export interface LeadResult {
  ok: boolean;
  field?: 'phone' | 'consent';
  message: string;
}

export const CHANNEL_HINTS: Record<ContactChannel, string> = {
  call: 'Позвоним с +7 (917) 818-87-02 — отвечает специалист клиники, не колл-центр.',
  telegram: 'Напишем в Telegram из клиники — без звонка и лишних уведомлений.',
  whatsapp: 'Напишем в WhatsApp с +7 (917) 818-87-02 — отвечает специалист клиники.',
};

/**
 * Isolated lead submission hook.
 * Replace the body with a real POST to CRM / Telegram bot / email endpoint
 * once backend integration is ready.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadResult> {
  const raw = payload.phone.trim();
  const digits = raw.replace(/\D/g, '');

  if (payload.allowTelegramUsername) {
    const isUsername = /^@?[a-zA-Z][a-zA-Z0-9_]{3,31}$/.test(raw);
    const isPhone = digits.length >= 11;
    if (!isUsername && !isPhone) {
      return {
        ok: false,
        field: 'phone',
        message:
          raw.length === 0
            ? 'Укажите @username в Telegram или номер телефона.'
            : 'Укажите @username в Telegram или 11 цифр номера.',
      };
    }
  } else if (digits.length < 11) {
    return {
      ok: false,
      field: 'phone',
      message:
        digits.length === 0
          ? 'Введите номер телефона (11 цифр).'
          : `В номере нужно 11 цифр — сейчас введено ${digits.length}.`,
    };
  }
  if (!payload.consent) {
    return {
      ok: false,
      field: 'consent',
      message: 'Поставьте галочку согласия на обработку данных (152-ФЗ).',
    };
  }

  const channelLabel =
    payload.channel === 'telegram'
      ? 'напишет в Telegram'
      : payload.channel === 'whatsapp'
        ? 'напишет в WhatsApp'
        : payload.safeWindow === 'text-only'
          ? 'напишет текстом с номера +7 (917) 818-87-02'
          : 'перезвонит с номера +7 (917) 818-87-02';
  const windowLabel =
    payload.safeWindow === 'morning'
      ? 'после 9:00'
      : payload.safeWindow === 'text-only'
        ? 'в ближайшее время'
        : 'в ближайшее время';

  return {
    ok: true,
    message: `Заявка принята. Специалист ${channelLabel} ${windowLabel}.`,
  };
}
