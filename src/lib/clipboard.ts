export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy (e.g. non-HTTPS LAN preview)
    }
  }
  const prevActive = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    ta.remove();
    prevActive?.focus({ preventScroll: true });
    return ok;
  } catch {
    prevActive?.focus({ preventScroll: true });
    return false;
  }
}
