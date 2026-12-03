/**
 * reveal.ts — the single scroll-reveal observer for the whole site.
 *
 * Input:  every element with the `.reveal` class (styles live in global.css).
 * Output: adds `.is-visible` the first time the element scrolls into view,
 *         then stops observing it (reveals run once).
 *
 * Stagger is expressed with `.delay-1` … `.delay-4` classes instead of inline
 * `style` attributes, so the page keeps working under a strict CSP.
 * Elements inside a hidden mode container (display:none) simply never
 * intersect until that mode is shown, so no extra wiring is needed.
 */
const targets = document.querySelectorAll<HTMLElement>('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    // threshold 0 + a bottom inset: tall cards still trigger, and the
    // animation starts slightly after the element crosses the fold.
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  targets.forEach((el) => observer.observe(el));
}
