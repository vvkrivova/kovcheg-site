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

export interface LeadConfirmationCopy {
  line1: string;
  line2: string;
  meta: string;
}

export function formatLeadConfirmation(opts: {
  channel?: ContactChannel;
  safeWindow?: SafeWindow;
  isMemo?: boolean;
  clinicPhone?: string;
}): LeadConfirmationCopy {
  const clinicPhone = opts.clinicPhone || '+7 (917) 818-87-02';
  const ch: ContactChannel = opts.channel || 'call';
  const sw: SafeWindow = opts.safeWindow || 'now';
  const windowWhen = sw === 'morning' ? 'после 9:00' : sw === 'text-only' ? 'только текстом' : 'в ближайшее время';
  const windowShort = sw === 'morning' ? 'после 9:00' : sw === 'text-only' ? 'только текст' : 'сейчас';

  if (opts.isMemo) {
    return {
      line1: 'Отправим памятку в Telegram',
      line2: 'без звонка — в ближайшее время',
      meta: 'памятка для близких',
    };
  }

  const chShort =
    ch === 'telegram' ? 'Telegram' : ch === 'whatsapp' ? 'WhatsApp' : sw === 'text-only' ? 'сообщение' : 'звонок';
  const meta = `${chShort}, ${windowShort}`;

  if (ch === 'telegram') {
    return {
      line1: 'Напишем в Telegram — без звонка',
      line2: sw === 'morning' ? 'после 9:00' : sw === 'text-only' ? 'только текстом' : 'в ближайшее время',
      meta,
    };
  }
  if (ch === 'whatsapp') {
    return {
      line1: `Напишем в WhatsApp ${windowWhen} с\u00A0номера`,
      line2: clinicPhone,
      meta,
    };
  }
  if (sw === 'text-only') {
    return {
      line1: 'Напишем текстом без звонка с\u00A0номера',
      line2: clinicPhone,
      meta,
    };
  }
  return {
    line1: `Перезвоним ${windowWhen} с\u00A0номера`,
    line2: clinicPhone,
    meta,
  };
}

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
