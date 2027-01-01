/**
 * Gentle Russian & international phone input formatter.
 * Formats +7 / 8 / 9 numbers as +7 (917) 818-87-02, preserves explicit
 * international numbers (+375..., +49..., +1...), and keeps caret position on edits.
 */
interface FormatPhoneResult {
  formatted: string;
  digitShift: number;
}

function formatPhoneInternal(raw: string, isBackwardDelete = false): FormatPhoneResult {
  const trimmed = raw.trimStart();
  const hasLeadingPlus = trimmed.startsWith('+');
  let digits = trimmed.replace(/\D/g, '');

  if (!digits) {
    if (hasLeadingPlus && !isBackwardDelete) {
      return { formatted: '+', digitShift: 0 };
    }
    return { formatted: '', digitShift: 0 };
  }

  // Explicit international number with non-Russian country code (e.g. +375, +49, +1)
  if (hasLeadingPlus && digits[0] !== '7') {
    const intlDigits = digits.slice(0, 15);
    return { formatted: `+${intlDigits}`, digitShift: 0 };
  }

  let digitShift = 0;

  // Handle pasting a full 11-digit number after an already typed +7 or 8
  if (digits.length === 12 && digits[0] === '7' && (digits[1] === '7' || digits[1] === '8')) {
    digits = '7' + digits.slice(2);
    digitShift = -1;
  } else if (digits[0] === '8') {
    digits = '7' + digits.slice(1);
  } else if (digits[0] === '9') {
    digits = '7' + digits;
    digitShift = 1;
  } else if (digits[0] !== '7') {
    digits = '7' + digits;
    digitShift = 1;
  }

  digits = digits.slice(0, 11);
  const rest = digits.slice(1);

  let out = '+7';
  if (rest.length > 0) out += ' (' + rest.slice(0, 3);
  if (rest.length > 3) out += ') ' + rest.slice(3, 6);
  if (rest.length > 6) out += '-' + rest.slice(6, 8);
  if (rest.length > 8) out += '-' + rest.slice(8, 10);
  return { formatted: out, digitShift };
}

export function formatRuPhone(raw: string): string {
  return formatPhoneInternal(raw, false).formatted;
}

function countDigitsBefore(str: string, pos: number): number {
  let count = 0;
  const end = Math.min(pos, str.length);
  for (let i = 0; i < end; i++) {
    if (/\d/.test(str[i])) count++;
  }
  return count;
}

function caretPosForDigitCount(formatted: string, targetDigits: number): number {
  if (targetDigits <= 0) {
    if (formatted.startsWith('+7')) return 2;
    if (formatted.startsWith('+')) return 1;
    return 0;
  }
  let seen = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i])) {
      seen++;
      if (seen === targetDigits) return i + 1;
    }
  }
  return formatted.length;
}

export function attachPhoneMask(root: ParentNode = document): void {
  root.querySelectorAll<HTMLInputElement>('input[type="tel"]').forEach((input) => {
    if (input.dataset.phoneMaskBound === 'true') return;
    input.dataset.phoneMaskBound = 'true';

    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Backspace') return;
      const start = input.selectionStart;
      const end = input.selectionEnd;
      if (start === null || end === null || start !== end || start === 0) return;

      const val = input.value;
      const prevChar = val[start - 1];
      if (!prevChar || /\d/.test(prevChar) || prevChar === '+') return;

      // Caret is right after a formatting separator (space, ')', '-', '(') — delete preceding digit
      let digitIdx = start - 1;
      while (digitIdx >= 0 && !/\d/.test(val[digitIdx])) {
        digitIdx--;
      }
      if (digitIdx < 0) return;

      // Let normal deletion clear "+7" cleanly when backspacing from just after "+7 ("
      if (val.startsWith('+7') && digitIdx <= 1) {
        e.preventDefault();
        input.value = '';
        input.setSelectionRange(0, 0);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }

      e.preventDefault();
      const targetDigits = countDigitsBefore(val, digitIdx);
      const nextRaw = val.slice(0, digitIdx) + val.slice(digitIdx + 1);
      const { formatted } = formatPhoneInternal(nextRaw, true);
      input.value = formatted;
      const nextCaret = caretPosForDigitCount(formatted, targetDigits);
      input.setSelectionRange(nextCaret, nextCaret);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    input.addEventListener('input', (e) => {
      const inputEvent = e as InputEvent;
      const isBackwardDelete = inputEvent.inputType === 'deleteContentBackward';
      const raw = input.value;
      const selStart = input.selectionStart ?? raw.length;
      const digitsBefore = countDigitsBefore(raw, selStart);

      const { formatted, digitShift } = formatPhoneInternal(raw, isBackwardDelete);
      if (raw !== formatted) {
        input.value = formatted;
        const nextCaret = caretPosForDigitCount(formatted, Math.max(0, digitsBefore + digitShift));
        try {
          input.setSelectionRange(nextCaret, nextCaret);
        } catch {
          // Ignore setSelectionRange errors on unsupported input states
        }
      }
    });
  });
}
