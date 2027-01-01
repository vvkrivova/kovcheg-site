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
  clinicPhone?: string;
}

export interface LeadResult {
  ok: boolean;
  field?: 'phone' | 'consent';
  message: string;
}

export function getChannelHint(channel: ContactChannel, clinicPhone: string): string {
  const phone = clinicPhone.trim() || 'телефона клиники';
  if (channel === 'telegram') {
    return 'Напишем в Telegram из клиники — без звонка и лишних уведомлений.';
  }
  if (channel === 'whatsapp') {
    return `Напишем в WhatsApp с ${phone} — отвечает специалист клиники.`;
  }
  return `Позвоним с ${phone} — отвечает специалист клиники, не колл-центр.`;
}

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
  const clinicPhone = opts.clinicPhone?.trim() || '';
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

export function isValidTelegramUsername(raw: string): boolean {
  const normalized = raw
    .trim()
    .replace(/^https?:\/\/(?:t\.me|telegram\.me)\//i, '')
    .replace(/^t\.me\//i, '')
    .replace(/^@/, '')
    .replace(/\/$/, '');

  if (normalized.length < 5 || normalized.length > 32) return false;
  if (!/^[a-zA-Z][a-zA-Z0-9_]*[a-zA-Z0-9]$/.test(normalized)) return false;
  if (normalized.includes('__')) return false;
  return true;
}

export function isValidMemoPhone(raw: string): boolean {
  const trimmed = raw.trim();
  if (!/^[+\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function formatSubmitError(clinicPhone?: string): string {
  const phone = clinicPhone?.trim();
  return phone
    ? `Не удалось отправить заявку. Попробуйте ещё раз или позвоните по номеру ${phone}.`
    : 'Не удалось отправить заявку. Попробуйте ещё раз или позвоните в клинику.';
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
    const isUsername = isValidTelegramUsername(raw);
    const isPhone = isValidMemoPhone(raw);
    if (!isUsername && !isPhone) {
      return {
        ok: false,
        field: 'phone',
        message:
          raw.length === 0
            ? 'Укажите @username в Telegram (от 5 символов) или номер телефона.'
            : 'Укажите корректный @username в Telegram (5–32 латинских символа) или номер телефона.',
      };
    }
  } else {
    const isInternational = raw.startsWith('+') && digits.length > 0 && digits[0] !== '7';
    if (isInternational) {
      if (!/^[+\d\s().-]+$/.test(raw) || digits.length < 8 || digits.length > 15) {
        return {
          ok: false,
          field: 'phone',
          message: 'Введите полный международный номер (от 8 до 15 цифр после +).',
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
  }
  if (!payload.consent) {
    return {
      ok: false,
      field: 'consent',
      message: 'Поставьте галочку согласия на обработку данных (152-ФЗ).',
    };
  }

  const clinicPhone = payload.clinicPhone?.trim();
  const phoneSuffix = clinicPhone ? ` с номера ${clinicPhone}` : '';
  const channelLabel =
    payload.channel === 'telegram'
      ? 'напишет в Telegram'
      : payload.channel === 'whatsapp'
        ? `напишет в WhatsApp${phoneSuffix}`
        : payload.safeWindow === 'text-only'
          ? `напишет текстом${phoneSuffix}`
          : `перезвонит${phoneSuffix}`;
  const windowLabel =
    payload.safeWindow === 'morning'
      ? 'после 9:00'
      : 'в ближайшее время';

  return {
    ok: true,
    message: `Заявка принята. Специалист ${channelLabel} ${windowLabel}.`,
  };
}
