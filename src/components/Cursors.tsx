import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useI18n } from '../i18n';

/**
 * Blocks the "collaborators" put in place. None contains another, so no block moves twice. Order in the DOM is the
 * order they are assembled when several enter the screen together.
 */
const TARGETS = [
  '.hero__greeting',
  '.hero__name',
  '.hero__availability',
  '.hero__roles',
  '.hero__summary',
  '.hero__actions',
  '.hero__stats',
  '.hero__profiles',
  '.hero__photo',
  '.hero__cards-title',
  '.hero-card',
  '.hero__stack',
  '.section-meta',
  '.panel__header',
  '.item',
  '.services-cta',
  '.curriculum__block--split > div',
  '.research__block',
  '.impact__header',
  '.module',
].join(', ');

/** Cursor colors: silver, white and graphite, each with readable label text (red is kept for type only). */
const COLORS = [
  { fill: '#b4bac5', text: '#000000' },
  { fill: '#ffffff', text: '#000000' },
  { fill: '#7a7e86', text: '#000000' },
];

const DRAG_MS = 850;
const STAGGER_MS = 110;
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

/**
 * The page is assembled by a crowd of labelled cursors, after the reference design: as each block scrolls into view a
 * cursor drags it into place from a little way off, inside a canvas-style selection box showing its size in pixels,
 * then lets go and leaves. Blocks are hidden only after this script runs, so without JavaScript or with reduced
 * motion the page is simply there. Decorative layer: aria-hidden, no pointer events.
 */
export function Cursors() {
  const { t } = useI18n();
  const enabled = useMediaQuery('(prefers-reduced-motion: no-preference)');
  const layerRef = useRef<HTMLDivElement>(null);
  const namesRef = useRef<string[]>([]);
  namesRef.current = t.cursors.names.split(',').map((name) => name.trim());

  useEffect(() => {
    const layer = layerRef.current;
    if (!enabled || !layer || typeof IntersectionObserver === 'undefined' || !Element.prototype.animate) return;

    const blocks = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const viewportTop = () => window.scrollY;
    // Only blocks below the current scroll position are taken apart; anything already scrolled past stays put.
    const pending = blocks.filter((el) => el.getBoundingClientRect().bottom + viewportTop() > viewportTop());
    pending.forEach((el) => el.classList.add('assemble-pending'));

    let counter = 0;
    let queueTime = 0;

    const assemble = (el: HTMLElement) => {
      const now = performance.now();
      const delay = Math.max(0, queueTime - now);
      queueTime = now + delay + STAGGER_MS;
      const index = counter++;

      const rect = el.getBoundingClientRect();
      const x = rect.left + window.scrollX;
      const y = rect.top + window.scrollY;
      const angle = (index * 137.5 * Math.PI) / 180;
      const distance = 70 + (index % 4) * 30;
      const dx = Math.round(Math.cos(angle) * distance);
      const dy = Math.round(Math.sin(angle) * distance * 0.6) + 24;
      const color = COLORS[index % COLORS.length]!;
      const names = namesRef.current;
      const name = names[index % names.length] ?? '';

      const group = document.createElement('div');
      group.className = 'drag';
      group.style.cssText = `left:${x}px;top:${y}px;width:${rect.width}px;height:${rect.height}px;--cursor-fill:${color.fill};--cursor-text:${color.text}`;
      group.innerHTML =
        '<div class="selection"><i></i><i></i><i></i><i></i><span class="selection__size"></span></div>' +
        '<div class="cursor"><svg viewBox="0 0 20 20"><path d="M2 1l15 7-6.5 2L8 17z" stroke="#000000" stroke-width="1.2" stroke-linejoin="round"/></svg><span class="cursor__name"></span></div>';
      group.querySelector('.selection__size')!.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
      group.querySelector('.cursor__name')!.textContent = name;
      layer.appendChild(group);

      const from = `translate(${dx}px, ${dy}px)`;
      const timing = { duration: DRAG_MS, delay, easing: EASE, fill: 'backwards' as const };
      el.classList.remove('assemble-pending');
      el.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }], timing);
      group.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: 'none', opacity: 1 }], timing);

      // Let go: the selection fades and the cursor drifts off.
      const cursor = group.querySelector<HTMLElement>('.cursor')!;
      const selection = group.querySelector<HTMLElement>('.selection')!;
      const leave = delay + DRAG_MS + 250;
      selection.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: leave, fill: 'forwards' });
      const away = cursor.animate(
        [{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * 0.8}px, ${40 + Math.abs(dy)}px)`, opacity: 0 }],
        { duration: 700, delay: leave + 100, easing: 'ease-in', fill: 'forwards' },
      );
      away.onfinish = () => group.remove();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .forEach((entry) => {
            observer.unobserve(entry.target);
            assemble(entry.target as HTMLElement);
          });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    );
    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      blocks.forEach((el) => el.classList.remove('assemble-pending'));
      layer.replaceChildren();
    };
  }, [enabled]);

  return <div ref={layerRef} className="cursors" aria-hidden="true" />;
}
