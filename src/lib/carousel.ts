export interface MobileCarouselOptions {
  trackId: string;
  dotSelector: string;
  activeClass: string;
  inactiveClass: string;
}

export function initMobileCarousel({
  trackId,
  dotSelector,
  activeClass,
  inactiveClass,
}: MobileCarouselOptions): void {
  const track = document.getElementById(trackId);
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>(dotSelector));
  if (!track || !dots.length) return;

  const cards = Array.from(track.children) as HTMLElement[];
  if (!cards.length) return;

  const getLocalOffsetLeft = (card: HTMLElement): number =>
    card.offsetParent === track ? card.offsetLeft : card.offsetLeft - track.offsetLeft;

  const syncDots = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    let idx = 0;

    if (track.scrollLeft <= 4) {
      idx = 0;
    } else if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
      idx = cards.length - 1;
    } else {
      const viewportCenter = track.scrollLeft + track.clientWidth / 2;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const cardCenter = getLocalOffsetLeft(card) + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < bestDist) {
          bestDist = dist;
          idx = i;
        }
      });
    }

    dots.forEach((dot, i) => {
      const active = i === idx;
      dot.classList.toggle('w-6', active);
      dot.classList.toggle(activeClass, active);
      dot.classList.toggle('w-2', !active);
      dot.classList.toggle(inactiveClass, !active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  track.addEventListener('scroll', syncDots, { passive: true });
  window.addEventListener('resize', syncDots, { passive: true });
  window.addEventListener('pageshow', syncDots);
  requestAnimationFrame(syncDots);

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const card = cards[i];
      if (!card) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      let left: number;
      if (i === 0) {
        left = 0;
      } else if (i === cards.length - 1) {
        left = maxScroll;
      } else {
        left = getLocalOffsetLeft(card) - (track.clientWidth - card.offsetWidth) / 2;
      }
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({
        left: Math.max(0, Math.min(maxScroll, left)),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    });
  });
}
