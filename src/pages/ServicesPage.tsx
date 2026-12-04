import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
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
  details: Record<string, { desc: string; img?: string }>;
};

const categories: Category[] = [
  { id: 'electrification', title: 'Electrification', intro: 'Power from the HT supply to the last light fitting.', img: electrification, items: electrificationServices, details: electrificationDetails },
  { id: 'panels', title: 'LT Panels', intro: 'Control and distribution panels, built to order.', img: panels, items: panelPortfolioServices, details: panelPortfolioDetails },
  { id: 'building', title: 'Building Systems', intro: 'Safety, security and communication for your building.', img: bms, items: bmsServices, details: bmsDetails },
  { id: 'automation', title: 'PLC & Automation', intro: 'Machines and processes that run and report themselves.', img: plc, items: plcServices, details: plcDetails },
];

// Pick a service on the left, read about it on the right.
function Explorer({ category, index }: { category: Category; index: number }) {
  const [selected, setSelected] = useState(category.items[0]);
  const detail = category.details[selected];
  const panel = useRef<HTMLElement>(null);

  const select = (item: string) => {
    setSelected(item);
    // Stacked layout: the description sits below the list, so bring it into view.
    if (window.innerWidth < 1024) panel.current?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <section id={category.id} className={`scroll-mt-36 py-16 md:py-24 ${index % 2 ? 'bg-white' : 'dot-bg bg-slate-50'}`}>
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
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all lg:px-5 ${
                  item === selected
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
              <div className="relative h-56 md:h-80">
                <img key={detail.img || category.img} src={detail.img || category.img} alt="" loading="lazy" className="animate-fade-in-up h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              </div>
              <div key={selected} className="animate-fade-in-up p-6 md:p-8">
                <h3 className="font-display text-2xl font-extrabold">{selected}</h3>
                <p className="mt-3 leading-relaxed text-slate-300">{detail.desc}</p>
              </div>
            </article>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Services - Enerquest Solutions';
  }, []);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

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
          <nav aria-label="Service categories" className="mt-9 flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="glow-card rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:!bg-accent">
                {c.title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {categories.map((c, i) => (
        <Explorer key={c.id} category={c} index={i} />
      ))}

      <section className="bg-slate-100 py-16 md:py-24">
        <div className="wrap">
          <p className="eyebrow text-accent">Core capabilities</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold md:text-5xl">
            Manufacturers of all kinds of electrical LT panel boards
          </h2>
          <div className="mt-12 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manufacturers.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 100}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-xl text-white">
                    <i className={m.icon} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.desc}</p>
                  <details className="mt-4 text-sm text-slate-700">
                    <summary className="cursor-pointer font-semibold text-accent">Read more</summary>
                    <div className="mt-3">{manufacturersDetails[m.name].desc}</div>
                  </details>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
