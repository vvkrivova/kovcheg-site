/**
 * Lightweight Russian HTML typographer for Astro static build & dev.
 * Prevents hanging prepositions/conjunctions, orphan em-dashes, split numbers/units,
 * and split initials while preserving HTML markup, scripts, styles, and attributes.
 */

const NBSP = '\u00A0';

// 1-3 letter Russian prepositions, conjunctions, particles, and short service words
// that should not hang alone at the end of a line.
const LEADING_BIND_RE =
  /(^|[\s\u00A0«„(\[—–])(в|во|с|со|к|ко|у|о|об|обо|и|а|я|но|не|ни|на|по|из|от|до|за|для|при|без|над|под|про|или|что|как|где|кто|чем|уже|ещё|он|она|оно|они|мы|вы|его|её|их|это|№|ул\.|пер\.|пр\.|пр-д\.?|д\.|ст\.|тел\.|ООО|МРЦ)[ \t]+(?=\S)/gi;

const TRAILING_BIND_RE =
  /(^|[\s\u00A0«„(\[—–])(в|во|с|со|к|ко|у|о|об|обо|и|а|я|но|не|ни|на|по|из|от|до|за|для|при|без|над|под|про|или|что|как|где|кто|чем|№|ул\.|пер\.|пр\.|пр-д\.?|тел\.|ООО|МРЦ)[ \t]+$/i;

// Year suffix "2000 г." binds LEFT to the year, whereas city prefix "г. Самара" binds RIGHT
const YEAR_SUFFIX_RE = /(\d{4})[ \t]+(г\.?)(?![А-Яа-яЁё])/gi;
const CITY_PREFIX_RE = /(^|[\s\u00A0«„(\[—–])(?<!\d{4}[\s\u00A0])(г\.)[ \t]+(?=[А-ЯЁ][а-яё])/g;

const TRAILING_PARTICLE_RE =
  /(\S)[ \t]+(бы|же|ли)(?=[\s\u00A0.,!?;:»”)\]]|$)/gi;

const DASH_BEFORE_RE = /(\S)[ \t]+([—–])(?=[ \t])/g;

const NUMBER_GROUP_RE = /(\d)[ \t]+(\d{3})(?!\d)/g;

const NUMBER_UNIT_RE =
  /(\d)[ \t]+(₽|%|МБ|КБ|ГБ|дней|дня|день|минут|минуты|минута|мин\.?|часа|часов|час|ч\.?|года|год|лет|раза|раз|месяцев|месяца|месяц|мес\.?|занятий|занятия|занятие|вопросов|вопроса|специалистов|специалиста|специалист|чел\.?|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?![А-Яа-яЁё])/gi;

const INITIALS_RE = /((?:^|[\s\u00A0«„(\[])[А-ЯЁ]\.)[ \t]+(?=[А-ЯЁ]\.|[А-ЯЁ][а-яё]+)/g;

const SKIP_TAGS = new Set(['script', 'style', 'textarea', 'pre', 'code', 'svg']);
const INLINE_OPEN_TAG_RE = /^<(?:a|strong|em|span|b|i|small|mark|abbr)\b/i;
const INLINE_CLOSE_TAG_RE = /^<\/(?:a|strong|em|span|b|i|small|mark|abbr)>$/i;

export function typografRussianText(
  text: string,
  followedByInlineTag = false,
  precededByInlineCloseTag = false,
): string {
  if (!text || !/[А-Яа-яЁё₽—–\d]/.test(text)) return text;

  let out = text;
  // Bind leading em/en dash right after an inline closing tag (e.g. "</strong> — психолог")
  if (precededByInlineCloseTag) {
    out = out.replace(/^[ \t]+([—–])(?=[ \t])/, `${NBSP}$1`);
  }
  // Bind em/en dashes to preceding word so a line never starts with a dash
  out = out.replace(DASH_BEFORE_RE, `$1${NBSP}$2`);
  // Bind year suffix ("2000 г.") left before binding "г. Самара" right
  out = out.replace(YEAR_SUFFIX_RE, `$1${NBSP}$2`);
  // Bind number groups (e.g. 126 000) and number + unit/currency/month
  out = out.replace(NUMBER_GROUP_RE, `$1${NBSP}$2`);
  out = out.replace(NUMBER_UNIT_RE, `$1${NBSP}$2`);
  // Bind city prefix ("г. Самара") right without affecting "2000 г. Министерством"
  out = out.replace(CITY_PREFIX_RE, `$1$2${NBSP}`);
  // Bind initials (А. В. Голомазов) — 2 passes for double initials
  out = out.replace(INITIALS_RE, `$1${NBSP}`);
  out = out.replace(INITIALS_RE, `$1${NBSP}`);
  // Bind particles (бы, же, ли) to preceding word
  out = out.replace(TRAILING_PARTICLE_RE, `$1${NBSP}$2`);
  // Bind short prepositions/conjunctions to following word (2 passes for chains like "а не в")
  out = out.replace(LEADING_BIND_RE, `$1$2${NBSP}`);
  out = out.replace(LEADING_BIND_RE, `$1$2${NBSP}`);

  if (followedByInlineTag) {
    out = out.replace(TRAILING_BIND_RE, `$1$2${NBSP}`);
  }

  return out;
}

export function typografHtml(html: string): string {
  const bodyStart = html.indexOf('<body');
  if (bodyStart === -1) return html;

  const headPart = html.slice(0, bodyStart);
  const bodyPart = html.slice(bodyStart);

  // Split body into tags (including comments) and text segments
  const tokens = bodyPart.split(/(<!--[\s\S]*?-->|<[^>]+>)/g);
  const skipStack: string[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (!token) continue;

    if (token.startsWith('<')) {
      if (token.startsWith('<!--') || token.startsWith('<!')) continue;
      const closeMatch = token.match(/^<\/([a-zA-Z0-9-]+)/);
      if (closeMatch) {
        const tag = closeMatch[1].toLowerCase();
        if (skipStack.length > 0 && skipStack[skipStack.length - 1] === tag) {
          skipStack.pop();
        }
        continue;
      }
      const openMatch = token.match(/^<([a-zA-Z0-9-]+)/);
      if (openMatch && !token.endsWith('/>')) {
        const tag = openMatch[1].toLowerCase();
        if (SKIP_TAGS.has(tag)) {
          skipStack.push(tag);
        }
      }
      continue;
    }

    if (skipStack.length > 0) continue;

    const prevToken = tokens[i - 1] ?? '';
    const nextToken = tokens[i + 1] ?? '';
    const followedByInlineTag = INLINE_OPEN_TAG_RE.test(nextToken);
    const precededByInlineCloseTag = INLINE_CLOSE_TAG_RE.test(prevToken);
    tokens[i] = typografRussianText(token, followedByInlineTag, precededByInlineCloseTag);
  }

  return headPart + tokens.join('');
}
