import { useEffect, useState } from 'react';
import { companyLogoMap } from '../data/companyLogoMap';
import { projectPhotos } from '../data/projectPhotos';
import ImageLightbox from '../components/ImageLightbox';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal, tilt, untilt } from '../components/motion';

const internationalProjects = [
{ name: 'United Fish Oman', location: 'Duqum, Oman', type: 'Food Processing' },
  { name: 'Afeefa Overseas SARL', location: 'Gabon, Africa', type: 'Commercial' }
];

const nationalProjects = [
  { name: 'Applied Materials', type: 'Manufacturing' },
  { name: 'ABB Power Products & Systems India Ltd', type: 'Industrial' },
  { name: 'KK Winds', type: 'Renewable Energy' },
  { name: 'Canara Hydraulics', type: 'Industrial' },
  { name: 'Mother Dairy', type: 'Food Processing' },
  { name: 'Climaveneta', type: 'HVAC' },
  { name: 'Trelleborg - Dabaspet', type: 'Manufacturing' },
  { name: 'Homag India Pvt Ltd', type: 'Industrial Automation' },
  { name: 'GEA Westfalia', type: 'Food Processing' },
  { name: 'DCX Cables-Aerospace- SEZ, Dabaspet', type: 'Aerospace' },
  { name: 'Shakti Precision Components india pvt ltd', type: 'Precision Engineering' },
  { name: 'Unibic', type: 'Food Processing' },
  { name: 'Nithin Sai Renewables', type: 'Renewable Energy' },
  { name: 'Kaynes Technology', type: 'Electronics' },
  { name: 'Difacto', type: 'Automation' },
  { name: 'Ather Energy', type: 'Electric Vehicles' },
  { name: 'Raneal Technologies', type: 'Technology' },
  { name: 'Avery Dennison', type: 'Manufacturing' },
  { name: 'Meyer Organics Pvt Ltd', type: 'Pharmaceuticals' },
  { name: 'Rajdhani Industrial Park', type: 'Industrial' },
  { name: 'Radisson Blue plaza-Hotel Mysore', type: 'Hospitality' },
  { name: 'Automotive Manufactures Pvt Ltd', type: 'Automotive' },
  { name: 'Sproutlife Foods Pvt Ltd', type: 'Food Processing' },
  { name: 'Global Printing & Packing Pvt Ltd', type: 'Printing & Packaging' },
  { name: 'IBEX Engineering Pvt Ltd', type: 'Engineering' },
  { name: 'Fahad Fishmeal & Oil Company', type: 'Food Processing' },
  { name: 'Beckman Coulter', type: 'Medical Devices' },
  { name: 'United Marine Products', type: 'Marine' },
  { name: 'Rajasriya Automotive Pvt Ltd', type: 'Automotive' },
  { name: 'SKyye Lounge', type: 'Hospitality' },
  { name: 'BAWA Fishmeal & Oil Co', type: 'Food Processing' },
  { name: '91 Spring Board', type: 'Co-working' },
  { name: 'Karnataka machine Tools', type: 'Machinery' },
  { name: 'RMZ Ecoworld', type: 'Commercial' },
  { name: 'BPE Biotree', type: 'Biotechnology' },
];

const clients = [
  ...internationalProjects.map((p) => ({ ...p, region: 'international' })),
  ...nationalProjects.map((p) => ({ ...p, location: 'India', region: 'national' })),
];

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'national', label: 'National' },
  { key: 'international', label: 'International' },
];

export default function ProjectsPage() {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<{ project: number; photo: number } | null>(null);

  useEffect(() => {
    document.title = 'Projects - Enerquest Solutions';
  }, []);

  const q = query.trim().toLowerCase();
  const shown = clients.filter(
    (c) => (tab === 'all' || c.region === tab) && `${c.name} ${c.type} ${c.location}`.toLowerCase().includes(q),
  );

  const project = open && projectPhotos[open.project];
  const step = (by: number) =>
    setOpen((o) => {
      if (!o) return o;
      const count = projectPhotos[o.project].photos.length;
      return { ...o, photo: (o.photo + by + count) % count };
    });

  return (
    <div className="text-ink">
      <header className="hero-grid-bg bg-ink pb-16 pt-32 text-center text-white md:pb-24 md:pt-40">
        <div className="wrap animate-fade-in-up">
          <p className="eyebrow text-orange-300">Our projects</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Work you can <span className="text-gradient-current">walk up to and see.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-300 md:text-lg">
            Real photographs from our sites, for industrial, commercial and retail clients in India and abroad.
          </p>
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3">
            {([
              ['500+', 'Projects'],
              [<><span className="block text-xs sm:inline sm:text-sm md:text-xl">Up to </span><span className="whitespace-nowrap">33 kV</span></>, 'Capacity'],
              ['3', 'Countries'],
            ] as const).map(([value, label]) => (
              <div key={label} className="glow-card flex flex-col-reverse rounded-xl p-4">
                <dt className="text-xs text-slate-300 sm:text-sm">{label}</dt>
                <dd className="text-gradient-current font-display text-xl font-extrabold sm:text-2xl md:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="dot-bg bg-slate-50 py-20 md:py-24" aria-labelledby="sites">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow text-accent">On site</p>
            <h2 id="sites" className="mt-3 font-display text-3xl font-extrabold md:text-5xl">Project showcase</h2>
            <p className="mt-3 text-slate-600">Select a project to browse its photos.</p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectPhotos.map((p, i) => (
              <Reveal key={p.folder} delay={(i % 3) * 100} className={i === 0 ? 'sm:col-span-2' : ''}>
                <button
                  onClick={() => setOpen({ project: i, photo: 0 })}
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                  className="tilt-card group block h-80 w-full overflow-hidden rounded-2xl bg-ink text-left text-white shadow-lg"
                >
                  <img src={p.cover} alt={`${p.name} project site`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold">
                    <i className="fas fa-images mr-1.5" aria-hidden="true" />
                    {p.photos.length} photos
                  </span>
                  <span className="absolute inset-x-0 bottom-0 block p-6">
                    <span className="eyebrow block text-orange-300">{p.tag}</span>
                    <span className="mt-2 block font-display text-2xl font-extrabold">{p.name}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24" aria-labelledby="clients">
        <div className="wrap">
          <p className="eyebrow text-accent">Client list</p>
          <h2 id="clients" className="mt-3 font-display text-3xl font-extrabold md:text-5xl">Who we have worked for</h2>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  aria-pressed={tab === t.key}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    tab === t.key ? 'bg-ink text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search clients"
              placeholder="Search name, location or industry"
              className="w-full rounded-full border border-slate-200 px-5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-orange-100 md:w-80"
            />
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => (
              <li key={c.name} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
                <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg border border-slate-100 p-1.5">
                  {companyLogoMap[c.name] ? (
                    <img src={`/images/COMPANIES/${companyLogoMap[c.name]}`} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <i className="fas fa-industry text-xl text-slate-400" aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-bold leading-snug">{c.name}</span>
                  <span className="mt-1 block text-xs text-slate-500">{c.type} · {c.location}</span>
                </span>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="mt-8 text-center text-slate-500">No clients match “{query}”.</p>}
        </div>
      </section>

      <QuoteBanner />

      {open && project && (
        <ImageLightbox
          isOpen
          imageSrc={encodeURI(`/images/view/${project.folder}/${project.photos[open.photo]}`)}
          imageAlt={`${project.name}, photo ${open.photo + 1}`}
          onClose={() => setOpen(null)}
          onNext={() => step(1)}
          onPrev={() => step(-1)}
          currentIndex={open.photo}
          totalImages={project.photos.length}
        />
      )}
    </div>
  );
}
