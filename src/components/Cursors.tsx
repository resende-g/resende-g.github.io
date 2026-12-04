import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useI18n } from '../i18n';

/** Elements a "collaborator" may select, in turn. Only ones on screen are picked. */
const TARGETS = '.hero__name, .hero__photo, .hero-card, .panel__title, .service, .project-card, .impact__title';

type Path = { ax: number; ay: number; fx: number; fy: number; phase: number };

const PATHS: Path[] = [
  { ax: 0.36, ay: 0.3, fx: 0.00011, fy: 0.00017, phase: 0 },
  { ax: 0.4, ay: 0.34, fx: 0.00013, fy: 0.00009, phase: 2.1 },
];

/**
 * Decorative "multiplayer" layer after the reference design: two labelled cursors drifting over the page and a
 * canvas-style selection box, with its size in pixels, that moves between elements every few seconds. Purely visual
 * (aria-hidden, no pointer events); off on touch screens, narrow screens and when reduced motion is requested.
 */
export function Cursors() {
  const { t } = useI18n();
  const enabled = useMediaQuery('(min-width: 1100px) and (hover: hover) and (prefers-reduced-motion: no-preference)');
  const cursorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const selectionRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    let target: Element | null = null;
    let lastPick = -Infinity;

    const pick = () => {
      const visible = Array.from(document.querySelectorAll(TARGETS)).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top > 80 && r.bottom < window.innerHeight - 20 && r.width > 0 && el !== target;
      });
      target = visible[Math.floor(Math.random() * visible.length)] ?? null;
    };

    const tick = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      PATHS.forEach((p, i) => {
        const el = cursorRefs.current[i];
        if (!el) return;
        const x = w * (0.5 + p.ax * Math.sin(now * p.fx + p.phase));
        const y = h * (0.5 + p.ay * Math.sin(now * p.fy + p.phase * 1.7));
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });

      if (now - lastPick > 3800) {
        lastPick = now;
        pick();
      }
      const box = selectionRef.current;
      if (box) {
        const r = target?.getBoundingClientRect();
        if (r && r.bottom > 0 && r.top < h) {
          box.style.opacity = '1';
          box.style.transform = `translate(${r.left - 6}px, ${r.top - 6}px)`;
          box.style.width = `${r.width + 12}px`;
          box.style.height = `${r.height + 12}px`;
          if (sizeRef.current) sizeRef.current.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        } else {
          box.style.opacity = '0';
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);

  if (!enabled) return null;

  const people = [
    { name: t.sections.recruiter, fill: '#df0202', text: '#ffffff' },
    { name: t.sections.client, fill: '#ffffff', text: '#000000' },
  ];

  return (
    <div className="cursors" aria-hidden="true">
      <div ref={selectionRef} className="selection" style={{ opacity: 0, top: 0, left: 0 }}>
        <i />
        <i />
        <i />
        <i />
        <span ref={sizeRef} className="selection__size" />
      </div>
      {people.map((person, i) => (
        <div
          key={person.name}
          ref={(el) => {
            cursorRefs.current[i] = el;
          }}
          className="cursor"
        >
          <svg viewBox="0 0 20 20">
            <path d="M2 1l15 7-6.5 2L8 17z" fill={person.fill} stroke="#000000" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span className="cursor__name" style={{ background: person.fill, color: person.text }}>
            {person.name}
          </span>
        </div>
      ))}
    </div>
  );
}
