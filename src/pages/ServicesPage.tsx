import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ImageLightbox from '../components/ImageLightbox';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal, tilt, untilt } from '../components/motion';
import {
  bmsDetails, bmsServices, electrificationDetails, electrificationServices, manufacturers, manufacturersDetails,
  panelPortfolioDetails, panelPortfolioServices, plcDetails, plcServices, sectors,
} from '../data/servicesData';
import electrification from '../public/images/home/electrification.jpg';
import panels from '../public/images/home/panels.jpg';
import bms from '../public/images/home/bms.jpg';
import plc from '../public/images/home/plc.jpg';

type Category = {
  id: string;
  title: string;
  intro: string;
  img: string;
  items: string[];
  details: Record<string, { desc?: string; img?: string }>;
};

const categories: Category[] = [
  { id: 'electrification', title: 'Electrification', intro: 'Power from the HT supply to the last light fitting.', img: electrification, items: electrificationServices, details: electrificationDetails },
  { id: 'panels', title: 'Low Voltage Switchgear and Automation Panel', intro: 'Control and distribution panels, built to order.', img: panels, items: panelPortfolioServices, details: panelPortfolioDetails },
  { id: 'building', title: 'Building Management System', intro: 'Safety, security and communication for your building.', img: bms, items: bmsServices, details: bmsDetails },
  { id: 'automation', title: 'PLC & Automation', intro: 'Machines and processes that run and report themselves.', img: plc, items: plcServices, details: plcDetails },
];

// Pick a service on the left, read about it on the right.
function Explorer({ category, index }: { category: Category; index: number }) {
  const [selected, setSelected] = useState(category.items[0]);
  const detail = category.details[selected];
  const image = detail.img || category.img;
  const [viewing, setViewing] = useState(false);
  const panel = useRef<HTMLElement>(null);

  const select = (item: string) => {
    setSelected(item);
    // Stacked layout: the description sits below the list, so bring it into view.
    if (window.innerWidth < 1024) panel.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section id={category.id} className={`scroll-mt-36 py-16 md:py-24 ${index % 2 ? 'bg-white' : 'dot-bg bg-slate-50'} ${index === 0 ? 'md:pt-16' : ''}`}>
      <Reveal className="wrap">
        <p className="eyebrow text-accent">0{index + 1} · {category.items.length} services</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">{category.title}</h2>
        <p className="mt-3 text-slate-600 md:text-lg">{category.intro}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-wrap content-start gap-2 lg:col-span-5 lg:flex-col lg:flex-nowrap">
            {category.items.map((item) => (
              <button
                key={item}
                onClick={() => select(item)}
                aria-pressed={item === selected}
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all lg:px-5 ${item === selected
                  ? 'border-ink bg-ink text-white shadow-lg lg:translate-x-2'
                  : 'border-slate-200 bg-white hover:border-orange-300 hover:text-accent'
                  }`}
              >
                {item}
                <span aria-hidden="true" className={`hidden lg:inline ${item === selected ? 'text-orange-300' : 'text-slate-300'}`}>→</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <article ref={panel} aria-live="polite" className="scroll-mb-24 overflow-hidden rounded-2xl bg-ink text-white shadow-2xl lg:sticky lg:top-36">
              <div className="relative h-56 overflow-hidden md:h-80">
                <img key={image} src={image} alt="" loading="lazy" className="animate-fade-in-up h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <button
                  type="button"
                  onClick={() => setViewing(true)}
                  className="absolute right-3 top-3 flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-accent md:right-4 md:top-4 md:text-sm"
                >
                  <i className="fas fa-expand" aria-hidden="true" /> View full image
                </button>
              </div>
              <div key={selected} className="animate-fade-in-up p-6 md:p-8">
                <h3 className="font-display text-2xl font-extrabold">{selected}</h3>
                {detail.desc && <p className="mt-3 leading-relaxed text-slate-300">{detail.desc}</p>}
              </div>
            </article>
          </div>
        </div>
      </Reveal>
      {viewing && (
        <ImageLightbox isOpen imageSrc={image} imageAlt={selected} caption={selected} onClose={() => setViewing(false)} />
      )}
    </section>
  );
}

// Pick a service on the left, see what it covers on the right; both columns share one height.
function Capabilities() {
  const [selected, setSelected] = useState(manufacturers[0].name);
  const panel = useRef<HTMLElement>(null);
  const active = manufacturers.find((m) => m.name === selected)!;
  const detail = manufacturersDetails[selected];

  const select = (name: string) => {
    setSelected(name);
    if (window.innerWidth < 1024) panel.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section className="bg-slate-100 py-16 md:py-24">
      <Reveal className="wrap">
        <p className="eyebrow text-accent">Core capabilities</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">Services we provide</h2>
        <p className="mt-3 max-w-2xl text-slate-600 md:text-lg">
          From substation design to annual maintenance, one team carries your project from drawing board to handover.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {manufacturers.map((m) => {
              const isActive = m.name === selected;
              return (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => select(m.name)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${isActive
                    ? 'border-accent bg-white text-ink shadow-lg lg:translate-x-2'
                    : 'border-transparent bg-white/60 text-slate-700 hover:border-orange-200 hover:bg-white hover:text-accent'
                    }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${isActive ? 'bg-gradient-to-br from-accent to-orange-400 text-white' : 'bg-orange-50 text-accent'}`}
                  >
                    <i className={m.icon} aria-hidden="true" />
                  </span>
                  <span className="flex-1">{m.name}</span>
                  <span aria-hidden="true" className={`hidden lg:inline ${isActive ? 'text-accent' : 'text-slate-300'}`}>→</span>
                </button>
              );
            })}
          </div>

          <article
            ref={panel}
            aria-live="polite"
            className="scroll-mb-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl md:p-8 lg:col-span-7"
          >
            <div key={selected} className="animate-fade-in-up">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-400 text-2xl text-white shadow-lg">
                  <i className={active.icon} aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-extrabold md:text-3xl">{active.name}</h3>
              </div>
              <p className="mt-5 leading-relaxed text-slate-600">{active.desc}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">{detail.heading}</p>
              <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {detail.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-slate-700">
                    <i className="fas fa-check-circle mt-0.5 text-accent" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}

export default function ServicesPage() {
  const { hash, key } = useLocation();

  useEffect(() => {
    document.title = 'Services - Enerquest Solutions';
  }, []);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className="text-ink">
      <header className="hero-grid-bg bg-ink pb-14 pt-32 text-center text-white md:pb-20 md:pt-40">
        <div className="wrap animate-fade-in-up">
          <p className="eyebrow text-orange-300">Our services</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Everything electrical, <span className="text-gradient-current">under one roof.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300 md:text-lg">
            Professional electrical contracting and maintenance, with experience in the commercial and retail sectors.
          </p>
          <nav aria-label="Equipment and testing" className="mt-9 flex justify-center">
            <Link
              to="/services/equipment"
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-accent to-orange-400 py-2.5 pl-2.5 pr-6 text-sm font-bold text-white shadow-lg shadow-orange-900/50 ring-1 ring-white/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/40 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/60 md:text-base"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40 [animation-duration:2.5s]" />
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-accent transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <i className="fas fa-bolt" aria-hidden="true" />
              </span>
              Equipment &amp; Testing Capabilities
              <i className="fas fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </header>

      <nav aria-label="Service categories" className="dot-bg bg-slate-50 pt-10 md:pt-14">
        <div className="wrap flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white hover:shadow-lg">
              {c.title}
            </a>
          ))}
        </div>
      </nav>

      {categories.map((c, i) => (
        <Explorer key={c.id} category={c} index={i} />
      ))}

      <Capabilities />

      <section className="hero-grid-bg bg-ink py-16 text-white md:py-24">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow text-orange-300">Sectors</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">Who we <span className="text-gradient-current">serve.</span></h2>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {sectors.map((s) => (
              <li key={s.name} onPointerMove={tilt} onPointerLeave={untilt} className="tilt-card glow-card flex flex-col items-center gap-3 rounded-2xl p-5 text-center">
                <i className={`${s.icon} text-2xl text-orange-300`} aria-hidden="true" />
                <span className="text-sm font-semibold">{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}
