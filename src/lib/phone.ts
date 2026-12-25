/**
 * Gentle Russian phone input formatter (+7 (917) 818-87-02).
 * Handles typing, paste, leading 8/7/9, and clean backspace without fighting selection.
 */
export function formatRuPhone(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (!digits) return '';

  if (digits[0] === '8') {
    digits = '7' + digits.slice(1);
  } else if (digits[0] === '9') {
    digits = '7' + digits;
  } else if (digits[0] !== '7') {
    digits = '7' + digits;
  }

  digits = digits.slice(0, 11);
  const rest = digits.slice(1);

  let out = '+7';
  if (rest.length > 0) out += ' (' + rest.slice(0, 3);
  if (rest.length >= 3) out += ')';
  if (rest.length > 3) out += ' ' + rest.slice(3, 6);
  if (rest.length > 6) out += '-' + rest.slice(6, 8);
  if (rest.length > 8) out += '-' + rest.slice(8, 10);
  return out;
}

export function attachPhoneMask(root: ParentNode = document): void {
  root.querySelectorAll<HTMLInputElement>('input[type="tel"]').forEach((input) => {
    if (input.dataset.phoneMaskBound === 'true') return;
    input.dataset.phoneMaskBound = 'true';

    input.addEventListener('input', () => {
      const formatted = formatRuPhone(input.value);
      if (input.value !== formatted) {
        input.value = formatted;
      }
    });
  });
}
