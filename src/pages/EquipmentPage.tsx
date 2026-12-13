import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal } from '../components/motion';

// Equipment & testing capabilities, grouped by function.
type Equipment = { name: string; icon: string; use: string; range?: string };
const equipmentGroups: { title: string; icon: string; tone: string; items: Equipment[] }[] = [
  {
    title: 'Electrical testing', icon: 'fas fa-tachometer-alt', tone: 'from-slate-800 to-ink',
    items: [
      { name: '1000V & 5000V Insulation Testers', icon: 'fas fa-tachometer-alt', use: 'Insulation resistance testing', range: '1000V & 5000V' },
      { name: 'Contact Resistance Meter', icon: 'fas fa-ruler-horizontal', use: 'Joint and contact resistance testing' },
      { name: 'Digital Earth Tester', icon: 'fas fa-globe-asia', use: 'Earth and grounding resistance testing' },
    ],
  },
  {
    title: 'High-voltage testing', icon: 'fas fa-bolt', tone: 'from-amber-500 to-yellow-400',
    items: [
      { name: '5 / 2.5 kV Testing Set', icon: 'fas fa-bolt', use: 'Dielectric withstand testing', range: '2.5-5 kV' },
      { name: '35 kVAC Testing Kit', icon: 'fas fa-charging-station', use: 'AC high-voltage withstand testing', range: '35 kVAC' },
      { name: 'Transformer Testing Kit', icon: 'fas fa-plug', use: 'AC high-voltage withstand testing', range: '35 kVAC' },
    ],
  },
  {
    title: 'Manufacturing machinery', icon: 'fas fa-industry', tone: 'from-accent to-orange-400',
    items: [
      { name: 'Busbar Cutting Machine', icon: 'fas fa-cut', use: 'Precision copper/aluminium busbar cutting' },
      { name: 'Busbar Bending Machine', icon: 'fas fa-tools', use: 'Forming copper busbars to profiles' },
    ],
  },
];

export default function EquipmentPage() {
  useEffect(() => {
    document.title = 'Equipment & Testing Capabilities - Enerquest Solutions';
  }, []);

  return (
    <div className="text-ink">
      <header className="hero-grid-bg bg-ink pb-14 pt-32 text-center text-white md:pb-20 md:pt-40">
        <div className="wrap animate-fade-in-up">
          <p className="eyebrow text-orange-300">Equipment &amp; testing</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Equipment &amp; <span className="text-gradient-current">testing capabilities.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300 md:text-lg">
            Equipment grouped by function, with the application and range of each instrument.
          </p>
          <Link to="/services" className="glow-card mt-9 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:!bg-accent">
            <i className="fas fa-arrow-left text-xs" aria-hidden="true" /> Back to services
          </Link>
        </div>
      </header>

    <section className="bg-white py-16 md:py-24">
      <Reveal className="wrap">

        <div className="grid gap-6 lg:grid-cols-3">
          {equipmentGroups.map((g) => (
            <div key={g.title} className="flex flex-col">
              <h3 className={`flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${g.tone} px-4 py-3 text-center text-xs font-bold uppercase tracking-widest ${g.tone.includes('yellow') ? 'text-ink' : 'text-white'}`}>
                <i className={g.icon} aria-hidden="true" /> {g.title}
              </h3>
              <ul className="mt-4 flex flex-1 flex-col gap-4">
                {g.items.map((e) => (
                  <li key={e.name} className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-lg text-white">
                      <i className={e.icon} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display font-extrabold leading-snug">{e.name}</h4>
                      <p className="mt-1 text-sm text-slate-600"><span className="font-semibold text-ink">Use:</span> {e.use}</p>
                      {e.range && <p className="text-sm text-slate-600"><span className="font-semibold text-ink">Range:</span> {e.range}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>

      <QuoteBanner />
    </div>
  );
}
