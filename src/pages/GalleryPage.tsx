import { useEffect, useRef, useState } from 'react';
import ImageLightbox from '../components/ImageLightbox';
import ProjectRing from '../components/ProjectRing';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal } from '../components/motion';
import { projectPhotos } from '../data/projectPhotos';

// One photo from each project in turn, so "All" starts with variety.
const longest = Math.max(...projectPhotos.map((p) => p.photos.length));
const allPhotos = Array.from({ length: longest }, (_, i) =>
  projectPhotos.flatMap((p) =>
    p.photos[i]
      ? [
          {
            project: p.name,
            tag: p.tag,
            src: encodeURI(`/images/view/${p.folder}/${p.photos[i]}`),
            thumb: encodeURI(`/images/thumbs/${p.folder}/${p.photos[i]}.jpg`),
            alt: `${p.name}, photo ${i + 1}`,
          },
        ]
      : [],
  ),
).flat();

// Three drifting rows for "All"; the full-screen view still steps through every photo.
const ROWS = [0, 1, 2].map((r) =>
  allPhotos
    .slice(0, 36)
    .map((photo, index) => ({ photo, index }))
    .filter((x) => x.index % 3 === r),
);

type Photo = (typeof allPhotos)[number];

function Tile({ photo, onClick, className, hidden }: { photo: Photo; onClick: () => void; className: string; hidden?: boolean }) {
  return (
    <button
      onClick={onClick}
      tabIndex={hidden ? -1 : 0}
      className={`group relative block overflow-hidden rounded-2xl bg-slate-800 text-left text-white shadow-lg ${className}`}
    >
      <img
        src={photo.thumb}
        // A newly added photo without a thumbnail still shows.
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = photo.src;
        }}
        alt={photo.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-3 pt-10 md:p-4 md:pt-12">
        <span className="block font-display text-sm font-bold md:text-base">{photo.project}</span>
        <span className="block text-xs text-orange-300">{photo.tag}</span>
      </span>
    </button>
  );
}

const videos = [
  ['PpGgD6xgXOc', 'Homag India'],
  ['8YMo3d4yRck', 'Meyer Organics'],
  ['BQDMyQyHDpo', 'Shakti Precision'],
  ['hXOW3Rxltyc', 'ABB-Hitachi'],
  ['--JpBJ3xLqM', 'Ibex Engineering'],
  ['tlQlAqkXIrI', 'Susheela Farm'],
];

// One scrollable row of pills: never wraps into uneven lines, whatever the number of projects.
const FILTERS = [{ name: 'All', count: allPhotos.length }, ...projectPhotos.map((p) => ({ name: p.name, count: p.photos.length }))];

function ProjectFilter({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = () => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Keep the chosen pill in view, including when it was picked from the ring in the header.
  // Scrolls only the row sideways, never the page.
  useEffect(() => {
    const el = track.current;
    const pill = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!el || !pill) return;
    el.scrollTo({ left: pill.offsetLeft - (el.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' });
  }, [value]);

  const nudge = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: 'smooth' });

  const arrow = (dir: 1 | -1, hidden: boolean) => (
    <button
      type="button"
      onClick={() => nudge(dir)}
      aria-label={dir === 1 ? 'Scroll projects right' : 'Scroll projects left'}
      tabIndex={hidden ? -1 : 0}
      className={`absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-lg transition hover:border-accent hover:text-accent md:flex ${
        dir === 1 ? 'right-1' : 'left-1'
      } ${hidden ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <i className={`fas fa-chevron-${dir === 1 ? 'right' : 'left'} text-sm`} aria-hidden="true" />
    </button>
  );

  return (
    <div className="relative mt-8 rounded-full border border-slate-200 bg-white/80 shadow-sm backdrop-blur">
      {arrow(-1, edges.start)}
      <div
        ref={track}
        onScroll={measure}
        className="no-scrollbar relative flex gap-1.5 overflow-x-auto scroll-smooth px-2 py-2 md:px-12"
        style={{
          maskImage: `linear-gradient(90deg, ${edges.start ? '#000' : 'transparent'}, #000 3rem, #000 calc(100% - 3rem), ${edges.end ? '#000' : 'transparent'})`,
        }}
      >
        {FILTERS.map((f, i) => {
          const active = value === f.name;
          // The pill after the selected one glows, hinting where to go next.
          const isNext = i === (FILTERS.findIndex((x) => x.name === value) + 1) % FILTERS.length;
          return (
            <button
              key={f.name}
              type="button"
              onClick={() => onChange(f.name)}
              aria-pressed={active}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                active ? 'bg-ink text-white shadow-md' : isNext ? 'next-hint bg-orange-50 text-accent ring-2 ring-accent/60' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
              }`}
            >
              {isNext && <i className="fas fa-arrow-right text-xs" aria-hidden="true" />}
              {f.name}
              <span
                className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold tabular-nums transition-colors ${
                  active ? 'bg-accent text-white' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>
      {arrow(1, edges.end)}
    </div>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [moving, setMoving] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [open, setOpen] = useState<number | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Gallery - Enerquest Solutions';
  }, []);

  const photos = filter === 'All' ? allPhotos : allPhotos.filter((p) => p.project === filter);
  const drifting = filter === 'All' && moving;
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  return (
    <div className="text-ink">
      <header className="hero-grid-bg bg-ink overflow-hidden pb-12 pt-32 text-center text-white md:pb-16 md:pt-40">
        <div className="wrap animate-fade-in-up">
          <p className="eyebrow text-orange-300">Gallery</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Our work, <span className="text-gradient-current">frame by frame.</span>
          </h1>
        </div>
        <div className="mt-2 md:mt-4">
          <ProjectRing
            onSelect={(name) => {
              setFilter(name);
              document.getElementById('photos')?.scrollIntoView();
            }}
          />
        </div>
      </header>

      <section className="hero-grid-bg border-t border-white/10 bg-ink py-16 text-white md:py-24" aria-labelledby="videos">
        <div className="wrap">
          <p className="eyebrow text-orange-300">In motion</p>
          <h2 id="videos" className="mt-3 font-display text-3xl font-extrabold md:text-5xl">
            Project videos
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map(([id, name], i) => (
              <Reveal key={id} delay={(i % 3) * 100}>
                <div className="glow-card overflow-hidden rounded-2xl">
                  <div className="aspect-video">
                    {playing === id ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${id}?autoplay=1`}
                        title={`${name} project video`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    ) : (
                      <button onClick={() => setPlaying(id)} aria-label={`Play ${name} video`} className="group relative block h-full w-full">
                        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                        <span className="absolute inset-0 flex items-center justify-center bg-ink/30 transition group-hover:bg-ink/10">
                          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent shadow-xl transition-transform group-hover:scale-110">
                            <i className="fas fa-play" aria-hidden="true" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                  <p className="p-4 font-display font-bold">{name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dot-bg scroll-mt-20 overflow-hidden bg-slate-50 py-16 md:py-24" id="photos" aria-labelledby="wall">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-accent">The photo wall</p>
              <h2 id="wall" className="mt-3 font-display text-3xl font-extrabold md:text-5xl">
                {filter === 'All' ? 'Straight from the site' : filter}
              </h2>
            </div>
            {filter === 'All' && (
              <button
                onClick={() => setMoving(!moving)}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent"
              >
                <i className={`fas fa-${moving ? 'th' : 'play'} mr-2`} aria-hidden="true" />
                {moving ? 'See all as a grid' : 'Moving view'}
              </button>
            )}
          </div>

          <ProjectFilter value={filter} onChange={setFilter} />
        </div>

        {drifting ? (
          <div className="mt-8 space-y-4 md:space-y-5">
            {ROWS.map((row, r) => (
              <div key={r} className="marquee">
                {/* Two identical halves so the -50% slide loops seamlessly. */}
                <div
                  className="marquee-track flex w-max"
                  style={{ animationDuration: `${[60, 75, 66][r]}s`, animationDirection: r === 1 ? 'reverse' : 'normal' }}
                >
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex gap-4 pr-4 md:gap-5 md:pr-5" aria-hidden={copy === 1}>
                      {row.map(({ photo, index }) => (
                        <Tile
                          key={photo.src}
                          photo={photo}
                          hidden={copy === 1}
                          onClick={() => setOpen(index)}
                          className="h-40 w-56 shrink-0 md:h-60 md:w-80"
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <ul className="wrap mt-8 grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 md:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
            {photos.map((p, i) => (
              // Every seventh photo is large, to break up the grid.
              <li key={p.src} className={`animate-fade-in-up ${i % 7 === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Tile photo={p} onClick={() => setOpen(i)} className="h-full w-full" />
              </li>
            ))}
          </ul>
        )}
      </section>

      <QuoteBanner />

      {open !== null && (
        <ImageLightbox
          isOpen
          imageSrc={photos[open].src}
          imageAlt={photos[open].alt}
          caption={`${photos[open].project} · ${photos[open].tag}`}
          onClose={() => setOpen(null)}
          onNext={() => step(1)}
          onPrev={() => step(-1)}
          currentIndex={open}
          totalImages={photos.length}
        />
      )}
    </div>
  );
}
