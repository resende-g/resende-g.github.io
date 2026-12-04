import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useI18n } from '../../i18n';
import { buildTimeline, cameraAt, poseOf, scrollFor, type Timeline } from './timeline';

/** Desktop-sized screens without a reduced-motion preference get the 3D flythrough; everything else the plain page. */
const FLY_QUERY = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const STORAGE_KEY = 'portfolio.view';
/** Distance between two sections along Z, in pixels (the stage's perspective is 1100px). */
const DEPTH = 1000;
const PARTICLE_COUNT = 42;

type Particle = { x: number; y: number; seed: number; kind: 'ring' | 'cross' | 'dot'; size: number };

/** Deterministic pseudo-random particles, so the scene is the same on every visit. */
function makeParticles(): Particle[] {
  let state = 20260412;
  const random = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const kind: Particle['kind'] = index % 7 === 0 ? 'dot' : index % 2 === 0 ? 'ring' : 'cross';
    // Kept out of a central band so the particles frame the content instead of crossing the text.
    const side = random() < 0.5 ? -1 : 1;
    return {
      x: side * (0.32 + random() * 0.42),
      y: (random() - 0.5) * 1.1,
      seed: random(),
      kind,
      size: kind === 'dot' ? 4 + random() * 3 : 10 + random() * 16,
    };
  });
}

function readPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'simple';
  } catch {
    return true;
  }
}

interface FlythroughProps {
  children: ReactNode;
}

/**
 * Page layout as a 3D flythrough: each section sits on its own plane along the Z axis inside a sticky, perspective
 * stage, and scrolling moves the camera forward through them. A section taller than the screen scrolls inside the
 * viewport before the camera flies on. The DOM keeps the reading order, so screen readers, keyboard focus and anchor
 * links work as on the plain page (focus and anchors are translated into the matching scroll offset). Narrow screens,
 * reduced motion, and visitors who pick the plain view get the ordinary column layout.
 */
export function Flythrough({ children }: FlythroughProps) {
  const { t } = useI18n();
  const capable = useMediaQuery(FLY_QUERY);
  const [preferred, setPreferred] = useState(readPreference);
  const enabled = capable && preferred;

  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const geometry = useRef<{ timeline: Timeline; tops: number[]; items: HTMLElement[]; visible: number[] } | null>(null);
  const [sections, setSections] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const particles = useMemo(makeParticles, []);

  const choose = (value: boolean) => {
    setPreferred(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? '3d' : 'simple');
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  };

  const wrapTop = () => (wrapRef.current ? wrapRef.current.getBoundingClientRect().top + window.scrollY : 0);

  /** Scrolls so that `target` (a section or anything inside one) is in focus. */
  const scrollToElement = useCallback((target: Element, behavior: ScrollBehavior) => {
    const geo = geometry.current;
    if (!geo) return false;
    const index = geo.items.findIndex((item) => item.contains(target));
    if (index < 0) return false;
    // The section may be scaled by its depth: measure on screen and divide by that scale.
    const item = geo.items[index]!;
    const itemRect = item.getBoundingClientRect();
    const scale = itemRect.height / (item.offsetHeight || 1) || 1;
    const offset = Math.max(0, (target.getBoundingClientRect().top - itemRect.top) / scale);
    const top = wrapTop() + scrollFor(geo.timeline, index, offset, geo.visible[index] ?? 0);
    window.scrollTo({ top, behavior });
    return true;
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!enabled || !wrap || !stage) return;

    const items = Array.from(stage.children).filter((el): el is HTMLElement => el instanceof HTMLElement && !el.classList.contains('fly__depth'));
    setSections(items.map((item) => item.id));
    let frame = 0;
    let lastCurrent = -1;

    const layout = () => {
      const viewport = window.innerHeight;
      const headerOffset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-offset')) || 72;
      const tops = items.map((_, index) => (index === 0 ? 10 : Math.round(headerOffset + 12)));
      const bottomGap = 24;
      const timeline = buildTimeline({
        heights: items.map((item) => item.offsetHeight),
        tops,
        viewportHeight: viewport,
        bottomGap,
        hold: Math.round(viewport * 0.2),
        flight: Math.round(viewport * 0.85),
      });
      geometry.current = { timeline, tops, items, visible: tops.map((top) => viewport - top - bottomGap) };
      wrap.style.height = `${timeline.length + viewport}px`;
    };

    const render = () => {
      frame = 0;
      const geo = geometry.current;
      if (!geo) return;
      const scroll = window.scrollY - wrapTop();
      const camera = cameraAt(geo.timeline, scroll);
      items.forEach((item, index) => {
        const pose = poseOf(geo.timeline, scroll, camera, index, geo.tops[index] ?? 0, DEPTH);
        const hidden = pose.opacity <= 0.01;
        item.style.transform = `translate3d(-50%, ${pose.y.toFixed(1)}px, ${pose.z.toFixed(1)}px)`;
        item.style.opacity = pose.opacity.toFixed(3);
        item.style.visibility = hidden ? 'hidden' : 'visible';
        item.style.zIndex = String(Math.round(1000 + pose.z / 10));
        item.style.pointerEvents = pose.active ? 'auto' : 'none';
        item.toggleAttribute('data-fly-active', pose.active);
      });
      const range = DEPTH * 2.6;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      particles.forEach((particle, index) => {
        const element = particleRefs.current[index];
        if (!element) return;
        const raw = (camera * DEPTH + particle.seed * range) % range;
        const z = raw - range * 0.8;
        const fade = z >= 0 ? 1 - z / (0.5 * DEPTH) : 1 + z / (2 * DEPTH);
        element.style.transform = `translate3d(${(particle.x * width).toFixed(1)}px, ${(particle.y * height).toFixed(1)}px, ${z.toFixed(1)}px)`;
        element.style.opacity = Math.max(0, Math.min(1, fade)).toFixed(3);
      });
      const mask = Math.min(1, Math.max(0, camera * 2)) * ((geo.tops[1] ?? 0) + 6);
      stage.style.setProperty('--fly-mask', `${mask.toFixed(1)}px`);
      const nearest = Math.round(camera);
      if (nearest !== lastCurrent) {
        lastCurrent = nearest;
        setCurrent(nearest);
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const relayout = () => {
      layout();
      schedule();
    };

    layout();
    render();

    // A deep link (#projects) lands on its section once the geometry exists.
    if (window.location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target && stage.contains(target)) scrollToElement(target, 'instant');
    }

    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(relayout);
    items.forEach((item) => resizeObserver?.observe(item));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', relayout);

    // Keyboard focus moving into a section that is not in focus brings the camera there.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const item = items.find((candidate) => candidate.contains(target));
      if (item && !item.hasAttribute('data-fly-active')) scrollToElement(target, 'instant');
    };
    // In-page links (header navigation, buttons such as "Services") map to the flythrough's scroll offsets.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target || !stage.contains(target) || target === stage) return;
      event.preventDefault();
      scrollToElement(target, 'smooth');
      window.history.pushState(null, '', `#${id}`);
    };
    stage.addEventListener('focusin', onFocusIn);
    document.addEventListener('click', onClick);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', relayout);
      stage.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('click', onClick);
      wrap.style.height = '';
      stage.style.removeProperty('--fly-mask');
      for (const item of items) {
        for (const property of ['transform', 'opacity', 'visibility', 'z-index', 'pointer-events']) item.style.removeProperty(property);
        item.removeAttribute('data-fly-active');
      }
      geometry.current = null;
    };
  }, [enabled, particles, scrollToElement]);

  const labelFor = (id: string) => {
    if (id === 'profile') return t.fly.home;
    return (t.nav as Record<string, string>)[id] ?? id;
  };

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) scrollToElement(target, 'smooth');
  };

  return (
    <>
      <div className={enabled ? 'fly fly--on' : 'fly'} ref={wrapRef}>
        <main id="main" ref={stageRef} className={enabled ? 'fly__stage' : 'container page'}>
          {enabled && (
            <div className="fly__depth" aria-hidden="true">
              {particles.map((particle, index) => (
                <span
                  key={index}
                  ref={(element) => {
                    particleRefs.current[index] = element;
                  }}
                  className={`fly__particle fly__particle--${particle.kind}`}
                  style={{ width: particle.size, height: particle.size }}
                />
              ))}
            </div>
          )}
          {children}
        </main>
      </div>

      {enabled && (
        <nav className="fly-rail glass" aria-label={t.fly.railLabel}>
          <ol className="fly-rail__list">
            {sections.map((id, index) => (
              <li key={id}>
                <button
                  type="button"
                  className="fly-rail__stop"
                  aria-current={index === current ? 'step' : undefined}
                  onClick={() => goTo(id)}
                >
                  <span className="fly-rail__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="fly-rail__label">{labelFor(id)}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {enabled && (
        <button type="button" className="fly-toggle glass" onClick={() => choose(false)}>
          {t.fly.simpleView}
        </button>
      )}

      {capable && !preferred && (
        <button type="button" className="fly-toggle glass" onClick={() => choose(true)}>
          {t.fly.immersiveView}
        </button>
      )}
    </>
  );
}
