import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useI18n } from '../../i18n';
import { Backdrop, type BackdropHandle } from './Backdrop';
import { activeSection, buildRunway, runwayTransform, scrollForOffset, tiltAt, type RunwayGeometry } from './runway';

/** Desktop-sized screens without a reduced-motion preference get the 3D runway; everything else the plain page. */
const FLY_QUERY = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';
const STORAGE_KEY = 'portfolio.view';
const MAX_TILT = 26;
/** A depth figure on the runway's edges every this many pixels of page. */
const RULER_STEP = 500;

function readPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'simple';
  } catch {
    return true;
  }
}

/** Four-point stars hovering over each section, after the reference's floating nodes. Offsets in px from the section top. */
const NODE_LAYOUT = [
  { x: 0.78, y: 30, h: 90 },
  { x: 0.83, y: 70, h: 150 },
  { x: 0.87, y: 20, h: 60 },
  { x: 0.9, y: 95, h: 120 },
  { x: 0.81, y: 120, h: 40 },
];

interface Layout {
  geometry: RunwayGeometry;
  tops: number[];
}

interface FlythroughProps {
  children: ReactNode;
}

/**
 * Page layout as a 3D runway (desktop): the page is one plane that tips back as you scroll, so the part already read
 * recedes toward a horizon and the next part arrives from the bottom. Section titles stand upright on the plane, depth
 * figures run along its edges, stars float above it, and the white mesh drifts in the dark space around it. The DOM keeps
 * the reading order: screen readers read it as the plain page, and keyboard focus and in-page links are translated into
 * the matching scroll offset. Narrow screens, reduced motion and visitors who pick the plain view get the column layout.
 */
export function Flythrough({ children }: FlythroughProps) {
  const { t } = useI18n();
  const capable = useMediaQuery(FLY_QUERY);
  const [preferred, setPreferred] = useState(readPreference);
  const enabled = capable && preferred;

  const wrapRef = useRef<HTMLDivElement>(null);
  const runwayRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<BackdropHandle>(null);
  const standeeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const layoutRef = useRef<Layout | null>(null);
  const [sections, setSections] = useState<{ id: string; top: number }[]>([]);
  const [rulerMarks, setRulerMarks] = useState<number[]>([]);
  const [current, setCurrent] = useState(0);

  const choose = (value: boolean) => {
    setPreferred(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? '3d' : 'simple');
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  };

  const labelFor = useCallback(
    (id: string) => (id === 'profile' ? t.fly.home : ((t.nav as Record<string, string>)[id] ?? id)),
    [t],
  );

  const wrapTop = () => (wrapRef.current ? wrapRef.current.getBoundingClientRect().top + window.scrollY : 0);

  /** Offset of an element from the top of the page plane, measured in the plane's own (untransformed) layout. */
  const offsetOnRunway = (element: HTMLElement): number => {
    const runway = runwayRef.current;
    let offset = 0;
    for (let node: HTMLElement | null = element; node && node !== runway; node = node.offsetParent as HTMLElement | null) {
      offset += node.offsetTop;
    }
    return offset;
  };

  const scrollToElement = useCallback((target: HTMLElement, behavior: ScrollBehavior) => {
    const layout = layoutRef.current;
    if (!layout) return;
    window.scrollTo({ top: wrapTop() + scrollForOffset(layout.geometry, offsetOnRunway(target)), behavior });
  }, []);

  const html = typeof document !== 'undefined' ? document.documentElement : null;
  useEffect(() => {
    html?.classList.toggle('is-runway', enabled);
    return () => html?.classList.remove('is-runway');
  }, [enabled, html]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const runway = runwayRef.current;
    if (!enabled || !wrap || !runway) return;

    const items = Array.from(runway.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && !el.hasAttribute('data-runway-deco'),
    );
    let frame = 0;
    let lastActive = -1;

    const layout = () => {
      const viewport = window.innerHeight;
      const runwayHeight = runway.offsetHeight;
      const geometry = buildRunway({ viewportHeight: viewport, runwayHeight, maxTilt: MAX_TILT });
      const tops = items.map((item) => item.offsetTop);
      layoutRef.current = { geometry, tops };
      wrap.style.height = `${geometry.maxScroll + viewport}px`;
      setSections((previous) => {
        const next = items.map((item, index) => ({ id: item.id, top: tops[index] ?? 0 }));
        return JSON.stringify(previous) === JSON.stringify(next) ? previous : next;
      });
      setRulerMarks((previous) => {
        const count = Math.floor(runwayHeight / RULER_STEP);
        return previous.length === count ? previous : Array.from({ length: count }, (_, i) => (i + 1) * RULER_STEP);
      });
    };

    const render = () => {
      frame = 0;
      const current = layoutRef.current;
      if (!current) return;
      const scroll = Math.min(Math.max(window.scrollY - wrapTop(), 0), current.geometry.maxScroll);
      const tilt = tiltAt(current.geometry, scroll);
      runway.style.transform = runwayTransform(current.geometry, scroll);
      runway.parentElement?.style.setProperty('--fog', (tilt / MAX_TILT).toFixed(3));
      // Titles and floating squares turn against the tilt, so they stand facing the viewer.
      for (const standee of standeeRefs.current) if (standee) standee.style.setProperty('--counter-tilt', `${-tilt}deg`);
      for (const node of nodeRefs.current) if (node) node.style.setProperty('--counter-tilt', `${-tilt}deg`);
      backdropRef.current?.update(scroll / Math.max(1, current.geometry.maxScroll), tilt / MAX_TILT);
      const active = activeSection(current.tops, current.geometry, scroll);
      if (active !== lastActive) {
        lastActive = active;
        setCurrent(active);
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

    if (window.location.hash.length > 1) {
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target && runway.contains(target) && target !== runway) scrollToElement(target, 'instant');
    }

    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(relayout);
    resizeObserver?.observe(runway);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', relayout);

    // Keyboard focus on something far up the plane or below the screen brings it to the reading line.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      const rect = target.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.2 || rect.bottom > window.innerHeight - 16) scrollToElement(target, 'instant');
    };
    // In-page links (header navigation, hero buttons) map to the runway's scroll offsets.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target || !runway.contains(target) || target === runway) return;
      event.preventDefault();
      scrollToElement(target, 'smooth');
      window.history.pushState(null, '', `#${id}`);
    };
    runway.addEventListener('focusin', onFocusIn);
    document.addEventListener('click', onClick);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', relayout);
      runway.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('click', onClick);
      wrap.style.height = '';
      runway.style.removeProperty('transform');
      layoutRef.current = null;
    };
  }, [enabled, scrollToElement]);

  const titled = useMemo(() => sections.filter((section) => section.id !== 'profile'), [sections]);

  if (!enabled) {
    return (
      <>
        <main id="main" className="container page">
          {children}
        </main>
        {capable && (
          <button type="button" className="fly-toggle glass" onClick={() => choose(true)}>
            {t.fly.immersiveView}
          </button>
        )}
      </>
    );
  }

  return (
    <>
      <div className="fly" ref={wrapRef}>
        <div className="fly__stage">
          <Backdrop ref={backdropRef} />
          <main id="main" ref={runwayRef} className="runway">
            <div className="runway__deco" data-runway-deco aria-hidden="true">
              {rulerMarks.map((mark) => (
                <span key={mark} className="runway__mark" style={{ top: mark }}>
                  <span>{mark}</span>
                  <span>{mark}</span>
                </span>
              ))}
              {titled.map((section, index) => (
                <div
                  key={section.id}
                  ref={(element) => {
                    standeeRefs.current[index] = element;
                  }}
                  className="runway__standee"
                  style={{ top: section.top }}
                >
                  <span className="runway__standee-number">{String(index + 1).padStart(2, '0')}</span>
                  {labelFor(section.id)}
                </div>
              ))}
              {titled.flatMap((section, sectionIndex) =>
                NODE_LAYOUT.map((node, nodeIndex) => {
                  const key = sectionIndex * NODE_LAYOUT.length + nodeIndex;
                  return (
                    <span
                      key={`${section.id}-${nodeIndex}`}
                      ref={(element) => {
                        nodeRefs.current[key] = element;
                      }}
                      className="runway__node"
                      style={{ left: `${node.x * 100}%`, top: section.top + node.y, ['--lift' as string]: `${node.h}px` }}
                    />
                  );
                }),
              )}
            </div>
            {children}
          </main>
        </div>
      </div>

      <nav className="fly-rail" aria-label={t.fly.railLabel}>
        <ol className="fly-rail__list">
          {sections.map((section, index) => (
            <li key={section.id}>
              <button
                type="button"
                className="fly-rail__stop"
                aria-current={index === current ? 'step' : undefined}
                onClick={() => {
                  const target = document.getElementById(section.id);
                  if (target) scrollToElement(target, 'smooth');
                }}
              >
                {labelFor(section.id)}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <button type="button" className="fly-toggle" onClick={() => choose(false)}>
        {t.fly.simpleView}
      </button>
    </>
  );
}
