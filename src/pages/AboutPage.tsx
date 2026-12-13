import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/AnimatedCounter';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal, tilt, untilt } from '../components/motion';
import { projectPhotos } from '../data/projectPhotos';
import hvImage from '../public/images/home/electrification.jpg';
import panelImage from '../public/images/home/panels.jpg';
import campusImage from '../public/images/home/homag.jpg';
import brochure from '../public/Enerquest_brouchure_2027.pdf';
import panelBrochure from '../public/Enerquest_Panel_Brouchure.pdf';
import siteImage from '../public/images/home/applied-materials.jpg';
import factoryImage from '../public/images/home/shakti.jpg';

const focusItems = [
  "CAD Systems",
  "Latest technology & quality service at affordable price",
  "Safe workplace for employees & visitors",
  "Client satisfaction as our driving force",
  "Automated cost accounting systems",
  "Project management systems to track schedule & delivery",
  "Close requirement analysis to propose cost-effective solutions",
  "Safety-first approach while delivering quality services",
  "Strong client relationships for ongoing support",
];

// Same order as focusItems.
const focusIcons = ['fas fa-drafting-compass', 'fas fa-microchip', 'fas fa-hard-hat', 'fas fa-handshake', 'fas fa-calculator', 'fas fa-tasks', 'fas fa-search', 'fas fa-shield-alt', 'fas fa-users'];

const commodities = [
  "HT & LT Distribution Solutions / Panels",
  "Indoor & Outdoor Lighting Solutions",
  "Earthing & Lightning Protection",
  "Liasioning & Breakdown Services",
  "Electrical Fabrication Works",
  "Access Control, CCTV, Fire Alarm & PA Systems",
  "Fire Extinguisher Systems, WLD & RR Systems",
  "Gas Suppression Systems",
  "Network, Audio & Video Solutions",
];

const testimonials = [
  {
    id: 1,
    text: "Enerquest Solutions provided us with the best quality service and have become the first choice among class 1 electrical contractors as they fulfill their promises of providing the service in the stipulated time and with the best quality.",
    author: "Satisfied Client",
    company: "Industrial Partner"
  },
  {
    id: 2,
    text: "Enerquest Solutions is one of the Finest Electrical Contractors & Engineers in Bangalore, What a great team! They were able to fix what we needed fast! Amazing with a job well done! I would highly recommend them!",
    author: "Happy Customer",
    company: "Commercial Client"
  },
  {
    id: 3,
    text: "Enerquest Solutions Private Limited is mainly impressive in design, & remarkable in supply, installation, testing, and commissioning of electrical systems.",
    author: "Project Manager",
    company: "Engineering Firm"
  }
];

const videos = [
  'JfWFaEl5ozA',
  'PpGgD6xgXOc',
  'hXOW3Rxltyc',
  '1G8WkbcNEgU',
  '--JpBJ3xLqM',
  '8YMo3d4yRck',
  'VOxdtjCELyo',
  'BQDMyQyHDpo',
  'tlQlAqkXIrI',
  'BgSyaSHf2KA',
  'qOA4PQu52u8',
  'fsIWD7r4uHY',
  'mFqh1P4ORqw',
];

// One player and a strip of thumbnails, so only a single YouTube embed is ever loaded.
function Videos() {
  const [current, setCurrent] = useState(0);
  const [play, setPlay] = useState(false);

  return (
    <div className="mt-12">
      <div className="mx-auto aspect-video max-w-4xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
        <iframe
          key={current}
          src={`https://www.youtube.com/embed/${videos[current]}${play ? '?autoplay=1' : ''}`}
          title={`Work sample ${current + 1}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <div className="mt-6 flex snap-x gap-3 overflow-x-auto pb-4">
        {videos.map((id, i) => (
          <button
            key={id}
            onClick={() => {
              setCurrent(i);
              setPlay(true);
            }}
            aria-label={`Play work sample ${i + 1}`}
            aria-pressed={i === current}
            className={`aspect-video w-40 shrink-0 snap-start overflow-hidden rounded-lg border-2 transition ${
              i === current ? 'border-orange-400' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Title({ eyebrow, children, dark }: { eyebrow: string; children: string; dark?: boolean }) {
  return (
    <Reveal className="text-center">
      <p className={`eyebrow ${dark ? 'text-orange-300' : 'text-accent'}`}>{eyebrow}</p>
      <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight md:text-5xl">{children}</h2>
    </Reveal>
  );
}

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us - Enerquest Solutions';
  }, []);

  return (
    <div className="text-ink">
      <header className="hero-grid-bg overflow-hidden bg-ink pb-14 pt-32 text-white md:pb-20 md:pt-40">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="animate-fade-in-up text-center lg:text-left">
            <p className="eyebrow text-orange-300">About Enerquest</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] md:text-6xl">
              Electrical work, <span className="text-gradient-current">done properly.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-slate-300 md:text-lg lg:mx-0">
              Enerquest Solutions Private Limited is a Supergrade Licensed Engineering, Procurement &amp; Construction
              Contractor based in Bengaluru. We deliver end-to-end turnkey electrical services, from substations (up to 33 kV) and
              switchgear to building automation, testing, commissioning and maintenance, for industrial, commercial and
              retail sectors.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link to="/contact" className="btn-accent">Talk to our engineers <span aria-hidden="true">→</span></Link>
              <Link to="/projects" className="inline-flex items-center justify-center rounded-md border border-white/40 px-7 py-3.5 font-semibold transition-colors hover:bg-white hover:text-ink">
                View Projects
              </Link>
            </div>
          </div>

          <div className="collage relative mx-auto h-[19rem] w-full max-w-xl sm:h-[26rem]" aria-hidden="true">
            <img src={siteImage} alt="" className="absolute left-0 top-0 w-[68%] rounded-2xl border border-white/20 shadow-2xl" />
            <img src={hvImage} alt="" className="absolute right-0 top-[18%] w-[52%] rounded-2xl border border-white/20 shadow-2xl" style={{ animationDelay: '-2s' }} />
            <img src={panelImage} alt="" className="absolute bottom-0 left-[12%] w-[55%] rounded-2xl border border-white/20 shadow-2xl" style={{ animationDelay: '-4s' }} />
          </div>
        </div>

        <dl className="wrap mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { value: <><AnimatedCounter end={500} />+</>, label: 'Projects' },
            { value: <><AnimatedCounter end={15} />+</>, label: 'Years experience' },
            { value: <><span className="block text-sm sm:inline md:text-xl">Up to </span><span className="whitespace-nowrap">33 kV</span></>, label: 'Substation capacity' },
            { value: '24/7', label: 'Support' },
          ].map((stat) => (
            <div key={stat.label} className="glow-card flex flex-col-reverse rounded-xl p-5 text-center">
              <dt className="text-sm text-slate-300">{stat.label}</dt>
              <dd className="text-gradient-current font-display text-3xl font-extrabold md:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Moving strip of real sites; two identical halves so the loop has no seam. */}
      <div className="marquee overflow-hidden bg-ink pb-10">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-4 pr-4" aria-hidden={copy === 1}>
              {projectPhotos.map((p) => (
                <figure key={p.folder} className="group relative h-40 w-60 shrink-0 overflow-hidden rounded-xl md:h-52 md:w-80">
                  <img src={p.cover} alt={`${p.name} site`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent px-4 pb-3 pt-8 text-sm font-semibold text-white">
                    {p.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-accent">Who we are</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-5xl">Professionally managed, Supergrade Licensed Engineering.</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              We specialize in design, supply, installation, testing and commissioning of electrical systems for
              industrial and commercial projects. Our portfolio includes large and complex engineering contracts executed
              with leading consultants and clients.
            </p>
            <h3 className="mt-6 font-display text-lg font-bold">End-to-end turnkey</h3>
            <p className="mt-1 text-slate-600">From substations and switchgear to underground cabling and building automation, a single partner for all electrical needs.</p>
            <h3 className="mt-5 font-display text-lg font-bold">Quality and safety</h3>
            <p className="mt-1 text-slate-600">We deliver on time and within budget, while maintaining strict safety and quality standards (ISO 9001:2015).</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={brochure} download="Enerquest_Brochure_2027.pdf" className="btn-accent">
                <i className="fas fa-download" aria-hidden="true" /> Download Brochure
              </a>
              <a href={panelBrochure} download="Enerquest_Panel_Brochure.pdf" className="btn-accent">
                <i className="fas fa-download" aria-hidden="true" /> Download Panel Brochure
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="relative pb-16 pr-8 sm:pr-16">
            <img src={campusImage} alt="Industrial campus at a client site" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" />
            <img src={factoryImage} alt="Electrification work inside a factory" loading="lazy" className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 rounded-2xl border-4 border-white object-cover shadow-2xl" />
          </Reveal>
        </div>
      </section>

      <section className="dot-bg bg-slate-50 py-16 md:py-24">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-lg md:p-10">
              <i className="fas fa-eye text-3xl text-accent" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-extrabold md:text-3xl">Our vision</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-600">To become a trusted electrical engineering and contracting company, known for quality work, reliable service, practical solutions, and timely project delivery. We aim to grow with our customers by providing safe, efficient, and sustainable electrical, automation, and BMS solutions.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="hero-grid-bg h-full rounded-3xl bg-ink p-8 text-white shadow-lg md:p-10">
              <i className="fas fa-bullseye text-3xl text-orange-300" aria-hidden="true" />
              <h2 className="mt-5 font-display text-2xl font-extrabold md:text-3xl">Our mission</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-300">To provide reliable and efficient electrical and automation solutions that help industries, businesses, and infrastructure grow with confidence. We focus on quality engineering, innovation, safety, and timely execution while understanding our customers’ needs and delivering practical solutions that create long-term value. We are committed to building strong relationships through honesty, professionalism, and responsible business practices.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="hero-grid-bg bg-ink py-16 text-white md:py-24">
        <div className="wrap">
          <Title eyebrow="Work samples" dark>See our work in motion.</Title>
          <Videos />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <Title eyebrow="Strengths">Our focus, strength and capabilities</Title>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {focusItems.map((item, i) => (
              <li key={item} onPointerMove={tilt} onPointerLeave={untilt} className="tilt-card group overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 hover:border-orange-300 hover:shadow-xl">
                <span aria-hidden="true" className="absolute -right-2 -top-5 font-display text-8xl font-extrabold text-slate-100 transition-colors group-hover:text-orange-100">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-lg text-orange-300 transition-colors group-hover:bg-accent group-hover:text-white">
                  <i className={focusIcons[i]} aria-hidden="true" />
                </span>
                <span className="relative mt-5 block font-display text-lg font-bold leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-100 py-16 md:py-24">
        <div className="wrap">
          <Title eyebrow="What we supply">Commodities</Title>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commodities.map((item) => (
              <li key={item} onPointerMove={tilt} onPointerLeave={untilt} className="tilt-card flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm hover:shadow-xl">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-white">
                  <i className="fas fa-bolt" aria-hidden="true" />
                </span>
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <Title eyebrow="Testimonials">What our clients say</Title>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 120}>
                <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
                  <i className="fas fa-quote-left text-3xl text-orange-300" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 leading-relaxed text-slate-700">{t.text}</blockquote>
                  <figcaption className="mt-6 border-t border-slate-100 pt-4">
                    <span className="block font-display font-bold">{t.author}</span>
                    <span className="text-sm text-slate-500">{t.company}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mx-auto mt-20 max-w-3xl text-center">
            <h2 className="font-display text-2xl font-extrabold md:text-3xl">We provide</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Enerquest regards quality as its lifeline and customer demand as its motivation. We combine technical
              development, quality assurance and environmental adaptation to deliver reliable, high-quality electrical
              solutions. Our experienced teams handle design, supply, installation, testing and commissioning, and every
              job is quality inspected for peace of mind.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">We continuously evaluate emerging techniques and systems to offer the best and most reliable options for our clients.</p>
            <Link to="/projects" className="mt-6 inline-block font-semibold text-accent hover:underline">
              View our projects <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <QuoteBanner />
    </div>
  );
}
