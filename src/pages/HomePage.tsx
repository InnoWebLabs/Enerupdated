import { useEffect, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import LogoCarousel from '../components/LogoCarousel';
import AnimatedCounter from '../components/AnimatedCounter';
import { useIntersectionObserver } from '../components/useIntersectionObserver';
import electrification from '../public/images/home/electrification.jpg';
import panels from '../public/images/home/panels.jpg';
import bms from '../public/images/home/bms.jpg';
import plc from '../public/images/home/plc.jpg';
import appliedMaterials from '../public/images/home/applied-materials.jpg';
import homag from '../public/images/home/homag.jpg';
import shakti from '../public/images/home/shakti.jpg';

const services = [
  { title: 'Electrification', img: electrification, text: 'HT & LT distribution, substations, lighting, earthing and liaisoning.' },
  { title: 'LT Panels', img: panels, text: 'PCC, MCC, APFC, AMF and DG synchronisation panels, built to order.' },
  { title: 'Building Systems', img: bms, text: 'Fire alarm, CCTV, access control, PA and networking.' },
  { title: 'PLC & Automation', img: plc, text: 'PLC programming, HMI, SCADA and drive configuration.' },
];

const projects = [
  { client: 'Applied Materials', tag: 'HT yard', img: appliedMaterials },
  { client: 'Homag India', tag: 'Industrial campus', img: homag },
  { client: 'Shakti Precision Components', tag: 'Manufacturing facility', img: shakti },
];

const reasons = [
  { icon: 'fas fa-bolt', title: 'Class 1 licence', text: 'Licensed by the Government of Karnataka for electrical contracting.' },
  { icon: 'fas fa-certificate', title: 'ISO 9001:2015', text: 'A certified quality management system behind every job.' },
  { icon: 'fas fa-shield-alt', title: 'CPRI approved', text: 'Products tested with the Central Power Research Institute.' },
  { icon: 'fas fa-headset', title: '24/7 support', text: 'Breakdown, shutdown and annual maintenance services.' },
];

const steps = [
  { title: 'Design', text: 'Load study, single line diagrams and layouts.' },
  { title: 'Supply', text: 'Panels and equipment specified to IS/IEC standards.' },
  { title: 'Install', text: 'Substations, cabling, earthing and lighting on site.' },
  { title: 'Commission', text: 'Testing, approvals and handover.' },
  { title: 'Maintain', text: 'Annual contracts and breakdown support.' },
];

// Leans a card towards the mouse; touch screens are left alone.
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  el.style.setProperty('--rx', `${(0.5 - y) * 9}deg`);
  el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
};
const untilt = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
};

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.01 });
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}

function Heading({ eyebrow, title, to, link }: { eyebrow: string; title: string; to: string; link: string }) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-5xl">{title}</h2>
      </div>
      <Link to={to} className="shrink-0 font-semibold hover:text-accent">
        {link} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    document.title = 'Enerquest Solutions - Home';
  }, []);

  return (
    <div className="text-ink">
      <HeroSection />

      {/* Numbers: carries the hero's dark blue into the page */}
      <div className="border-t border-white/10 bg-ink text-white">
        <dl className="wrap grid grid-cols-2 gap-3 py-10 md:grid-cols-4 md:gap-5">
          {[
            { value: <><AnimatedCounter end={500} />+</>, label: 'Projects delivered' },
            { value: <><AnimatedCounter end={15} />+</>, label: 'Years of experience' },
            { value: '11/33 kV', label: 'Substation capacity' },
            { value: '24/7', label: 'Support' },
          ].map((s) => (
            <div key={s.label} className="glow-card flex flex-col-reverse rounded-xl p-5 text-center md:p-7">
              <dt className="mt-1 text-sm text-slate-300">{s.label}</dt>
              <dd className="text-gradient-current font-display text-3xl font-extrabold md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <LogoCarousel />

      <section className="dot-bg bg-slate-50 py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <Heading eyebrow="What we do" title="One partner for the whole electrical scope." to="/services" link="All services" />
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 120} className={i % 2 ? 'lg:mt-12' : 'lg:mb-12'}>
                <Link to="/services" onPointerMove={tilt} onPointerLeave={untilt} className="tilt-card group relative flex h-[27rem] items-end overflow-hidden rounded-2xl bg-ink text-white shadow-xl">
                  <img src={s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
                  <span aria-hidden="true" className="absolute right-5 top-4 font-display text-5xl font-extrabold text-white/80 drop-shadow-lg">0{i + 1}</span>
                  <div className="relative p-6">
                    <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{s.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-300">
                      Explore <span aria-hidden="true" className="transition-transform group-hover:translate-x-1.5">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-accent">How we work</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight md:text-5xl">
              From drawing board to <span className="text-accent">live power.</span>
            </h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-8 lg:grid-cols-5 lg:gap-5">
            <li aria-hidden="true" className="current-line absolute left-6 top-0 h-full w-0.5 lg:left-0 lg:top-6 lg:h-0.5 lg:w-full" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <Reveal delay={i * 150} className="flex gap-5 lg:block">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-display font-bold text-white ring-4 ring-orange-100">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold lg:mt-5">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-slate-100 py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <Heading eyebrow="Selected work" title="Built on site, for names you know." to="/projects" link="All projects" />
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-5 lg:grid-rows-2">
            {projects.map((p, i) => (
              <Reveal key={p.client} delay={i * 120} className={i === 0 ? 'lg:col-span-3 lg:row-span-2' : 'lg:col-span-2'}>
                <Link to="/gallery" className="group relative block h-80 overflow-hidden rounded-2xl bg-ink text-white shadow-lg transition-shadow duration-500 hover:shadow-2xl lg:h-full lg:min-h-[17rem]">
                  <img src={p.img} alt={`${p.client} project site`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                    <div>
                      <p className="eyebrow text-orange-300">{p.tag}</p>
                      <h3 className={`mt-2 font-display font-extrabold ${i === 0 ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'}`}>{p.client}</h3>
                    </div>
                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 text-lg transition-all duration-300 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent">
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="hero-grid-bg bg-ink py-20 text-white md:py-28">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow text-orange-300">Why Enerquest</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight md:text-5xl">
              Credentials your project <span className="text-gradient-current">can rely on.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 120}>
                <div onPointerMove={tilt} onPointerLeave={untilt} className="tilt-card glow-card h-full rounded-2xl p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-2xl shadow-lg shadow-orange-900/40">
                    <i className={r.icon} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/certifications" className="inline-block font-semibold hover:text-orange-300">
              View certificates <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <Reveal className="wrap">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent via-[#d9481a] to-orange-500 px-6 py-14 text-center text-white shadow-2xl shadow-orange-900/20 md:px-16 md:py-20">
            <i aria-hidden="true" className="fas fa-bolt absolute -bottom-10 -right-4 text-[15rem] text-white/10" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold md:text-5xl">Have a project in mind?</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg">Our engineers reply within 24 hours with next steps.</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/contact" className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                  Request a Quote
                </Link>
                <a href="tel:+919036727331" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/60 px-8 py-4 font-semibold transition hover:bg-white/10">
                  <i className="fas fa-phone" aria-hidden="true" /> +91 90367 27331
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
