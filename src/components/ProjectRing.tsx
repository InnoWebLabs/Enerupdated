import { useEffect, useRef, useState } from 'react';
import { projectPhotos } from '../data/projectPhotos';

const n = projectPhotos.length;
const angle = 360 / n;

/** 3D turntable of project covers. Clicking the front card selects that project. */
export default function ProjectRing({ onSelect }: { onSelect: (name: string) => void }) {
  // Position in cards. It never wraps, so the ring never spins all the way back.
  const [pos, setPos] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const target = useRef<number | null>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const front = ((Math.round(pos) % n) + n) % n;
  // Glide to a whole card; repeated presses add up.
  const move = (by: number) => (target.current = Math.round(target.current ?? pos) + by);

  useEffect(() => {
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(now - last, 100);
      last = now;
      setPos((p) => {
        const to = target.current;
        if (to === null) return paused || stopped ? p : p + dt / 3200;
        if (Math.abs(to - p) < 0.005) {
          target.current = null;
          return to;
        }
        return p + (to - p) * Math.min(1, dt / 180);
      });
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [paused, stopped]);

  const arrow = 'glow-card flex h-11 w-11 items-center justify-center rounded-full transition hover:!bg-accent';

  return (
    <div
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="ring-stage"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          const moved = startX.current === null ? 0 : e.clientX - startX.current;
          if (Math.abs(moved) > 40) {
            swiped.current = true;
            move(-Math.sign(moved));
          }
          startX.current = null;
        }}
      >
        <div className="ring" style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${-pos * angle}deg)` }}>
          {projectPhotos.map((p, i) => {
            const away = Math.min((i - front + n) % n, (front - i + n) % n);
            const gap = Math.abs(((((i - pos) % n) + n * 1.5) % n) - n / 2);
            return (
              <button
                key={p.folder}
                // Holds still while the mouse is on a card, so it can be clicked.
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
                onPointerLeave={() => setPaused(false)}
                // Only the front card is in the tab order; the arrows reach the rest.
                tabIndex={away ? -1 : 0}
                aria-hidden={away > 0}
                aria-label={`Show ${p.name} photos`}
                onClick={() => {
                  if (swiped.current) return;
                  if (!away) return onSelect(p.name);
                  const ahead = (i - front + n) % n;
                  move(ahead <= n / 2 ? ahead : ahead - n);
                }}
                className={`ring-card ${away ? '' : 'ring-card-front'}`}
                style={{ transform: `rotateY(${i * angle}deg) translateZ(var(--r))`, opacity: Math.max(0, 1 - gap * 0.27) }}
              >
                <img src={p.cover} alt="" draggable={false} className="h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent p-4 pt-10 text-left">
                  <span className="eyebrow block text-orange-300">{p.tag}</span>
                  <span className="mt-1 block font-display text-lg font-extrabold">{p.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button className={arrow} onClick={() => move(-1)} aria-label="Previous project">
          <i className="fas fa-chevron-left" aria-hidden="true" />
        </button>
        <button className={arrow} onClick={() => setStopped(!stopped)} aria-label={stopped ? 'Start rotation' : 'Stop rotation'}>
          <i className={`fas fa-${stopped ? 'play' : 'pause'}`} aria-hidden="true" />
        </button>
        <button className={arrow} onClick={() => move(1)} aria-label="Next project">
          <i className="fas fa-chevron-right" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-400">Tap the front card to see that project's photos</p>
    </div>
  );
}
