import { useEffect, useState } from 'react';
import ImageLightbox from '../components/ImageLightbox';
import QuoteBanner from '../components/QuoteBanner';
import { Reveal, tilt, untilt } from '../components/motion';
import { awards, workCompletionCertificates } from '../data/awardsData';
import { certificationsCommitment, compliances } from '../data/certificationsData';
import iso from '../public/images/awards/iso.jpg';
import cpri from '../public/images/awards/cpri.jpg';
import msme from '../public/images/awards/msme.jpg';
import msmePdf from '../public/MSME_Certificate.pdf';
import cpriPdf from '../public/CPRI_Documents.pdf';
import thumb1 from '../public/images/awards/thumb1.jpg';
import full1 from '../public/images/awards/full1.jpg';
import thumb2 from '../public/images/awards/thumb2.jpg';
import full2 from '../public/images/awards/full2.jpg';
import thumb3 from '../public/images/awards/thumb3.jpg';
import full3 from '../public/images/awards/full3.jpg';
import thumb4 from '../public/images/awards/thumb4.jpg';
import full4 from '../public/images/awards/full4.jpg';
import thumb5 from '../public/images/awards/thumb5.jpg';
import full5 from '../public/images/awards/full5.jpg';
import thumb6 from '../public/images/awards/thumb6.jpg';
import full6 from '../public/images/awards/full6.jpg';
import thumb7 from '../public/images/awards/thumb7.jpg';
import full7 from '../public/images/awards/full7.jpg';
import thumb8 from '../public/images/awards/thumb8.jpg';
import full8 from '../public/images/awards/full8.jpg';
import thumb9 from '../public/images/awards/thumb9.jpg';
import full9 from '../public/images/awards/full9.jpg';
import thumb10 from '../public/images/awards/thumb10.jpg';
import full10 from '../public/images/awards/full10.jpg';
import thumb11 from '../public/images/awards/thumb11.jpg';
import full11 from '../public/images/awards/full11.jpg';
import thumb12 from '../public/images/awards/thumb12.jpg';
import full12 from '../public/images/awards/full12.jpg';
import thumb13 from '../public/images/awards/thumb13.jpg';
import full13 from '../public/images/awards/full13.jpg';

// Web-sized copies of public/images/AWARDS/Award1.jpg to Award13.jpg, in that order.
const awardImages = [
  [thumb1, full1],
  [thumb2, full2],
  [thumb3, full3],
  [thumb4, full4],
  [thumb5, full5],
  [thumb6, full6],
  [thumb7, full7],
  [thumb8, full8],
  [thumb9, full9],
  [thumb10, full10],
  [thumb11, full11],
  [thumb12, full12],
  [thumb13, full13],
];

type Slide = { src: string; title: string };

// A credential with a pdf opens the full PDF in a new tab; the img is its first page.
const credentials: { title: string; label: string; img: string; pdf?: string; points: string[] }[] = [
  {
    title: 'ISO 9001:2015',
    label: 'Quality Management System',
    img: iso,
    points: ['Design, development and manufacturing of LT panels', 'HT & LT distribution systems and lighting', 'LV, fire safety and security systems'],
  },
  {
    title: 'CPRI test reports',
    label: 'Central Power Research Institute',
    img: cpri,
    pdf: cpriPdf,
    points: ['Short-circuit withstand: 65kA for 1 s, 143kA peak', 'Temperature-rise test to IEC 61439', 'IP 55 test to IEC 60529', '4000A outdoor LT panel, Feb to May 2023'],
  },
  {
    title: 'MSME Udyam Registration',
    label: 'Ministry of MSME, Govt. of India',
    img: msme,
    pdf: msmePdf,
    points: ['Udyam No. UDYAM-KR-03-0028566', 'Registered as a Small enterprise', 'Manufacturing and electrical installation'],
  },
];

const certificates: Slide[] = workCompletionCertificates.map((c) => ({
  src: `/images/Work-Completion/${c.imagePath}`,
  title: c.title,
}));

const awardSlides: Slide[] = awards.map((a, i) => ({ src: awardImages[i][1], title: a.title }));

function Title({ eyebrow, children, text }: { eyebrow: string; children: string; text: string }) {
  return (
    <Reveal className="text-center">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">{children}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-slate-600">{text}</p>
    </Reveal>
  );
}

export default function CertificationsPage() {
  const [viewer, setViewer] = useState<{ slides: Slide[]; index: number } | null>(null);

  useEffect(() => {
    document.title = 'Certifications - Enerquest Solutions';
  }, []);

  const step = (by: number) =>
    setViewer((v) => v && { ...v, index: (v.index + by + v.slides.length) % v.slides.length });

  const imageCredentials = credentials.filter((c) => !c.pdf);
  const documents: Slide[] = imageCredentials.map((c) => ({ src: c.img, title: c.title }));
  const openDocument = (c: (typeof credentials)[number]) => setViewer({ slides: documents, index: imageCredentials.indexOf(c) });
  const pdfLink = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <div className="text-ink">
      <header className="hero-grid-bg bg-ink pb-16 pt-32 text-white md:pb-24 md:pt-40">
        <div className="wrap animate-fade-in-up text-center">
          <p className="eyebrow text-orange-300">Certifications</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] md:text-6xl">
            Proof, <span className="text-gradient-current">not just promises.</span>
          </h1>
        </div>

        <div className="wrap mt-14 grid gap-6 lg:grid-cols-2">
          {credentials.map((c, i) => (
            <article
              key={c.title}
              onPointerMove={tilt}
              onPointerLeave={untilt}
              className={`tilt-card glow-card flex flex-col gap-5 rounded-3xl p-5 sm:flex-row md:p-7 ${i === credentials.length - 1 && credentials.length % 2 ? 'lg:col-span-2 lg:mx-auto lg:w-1/2' : ''}`}
            >
              {c.pdf ? (
                <a
                  href={c.pdf}
                  {...pdfLink}
                  aria-label={`Open ${c.title} PDF`}
                  className="mx-auto block h-[230px] w-[173px] shrink-0 overflow-hidden rounded-lg bg-white shadow-2xl transition-transform hover:scale-105"
                >
                  <img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </a>
              ) : (
                <button
                  onClick={() => openDocument(c)}
                  aria-label={`View ${c.title} document`}
                  className="mx-auto h-[230px] w-[173px] shrink-0 overflow-hidden rounded-lg bg-white shadow-2xl transition-transform hover:scale-105"
                >
                  <img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </button>
              )}
              <div>
                <p className="eyebrow text-orange-300">{c.label}</p>
                <h2 className="mt-2 font-display text-[1.35rem] font-extrabold md:text-[1.7rem]">{c.title}</h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {c.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <i className="fas fa-check mt-1 text-orange-300" aria-hidden="true" /> {point}
                    </li>
                  ))}
                </ul>
                {c.pdf ? (
                  <a href={c.pdf} {...pdfLink} className="mt-5 inline-block font-semibold text-orange-300 hover:underline">
                    View document <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <button onClick={() => openDocument(c)} className="mt-5 font-semibold text-orange-300 hover:underline">
                    View document <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <Title eyebrow="From our clients" text="Certificates of successful project completion from our clients and partners.">
            Work completion
          </Title>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workCompletionCertificates.map((c, i) => (
              <Reveal key={c.id} delay={i * 120}>
                <button
                  onClick={() => setViewer({ slides: certificates, index: i })}
                  onPointerMove={tilt}
                  onPointerLeave={untilt}
                  className="tilt-card group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-lg hover:shadow-2xl"
                >
                  <span className="block h-80 overflow-hidden bg-slate-100">
                    <img src={certificates[i].src} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="block p-5">
                    <span className="eyebrow block text-accent">{c.client}</span>
                    <span className="mt-2 block font-display font-bold">{c.title}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dot-bg bg-slate-50 py-16 md:py-24">
        <div className="wrap">
          <Title eyebrow="Recognition" text="Awards and mementos received over the years. Select one to see it full size.">
            Awards & recognition
          </Title>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {awards.map((award, i) => (
              <button
                key={award.id}
                onClick={() => setViewer({ slides: awardSlides, index: i })}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink text-left text-white shadow-md hover:shadow-2xl"
              >
                <img src={awardImages[i][0]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 pb-4 pt-10 font-display text-sm font-bold md:text-base">
                  {award.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="hero-grid-bg bg-ink py-16 text-white md:py-24">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow text-orange-300">Compliances</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold md:text-5xl">
              Statutory and safety <span className="text-gradient-current">cover.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">We strictly adhere to all statutory and regulatory compliances for your peace of mind.</p>
          </Reveal>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {compliances.map((c) => (
              <li key={c.code} className="glow-card flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 font-display text-sm font-extrabold">
                  {c.code}
                </span>
                <span className="text-sm font-semibold">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <Reveal className="wrap max-w-3xl text-center">
          <i className={`${certificationsCommitment.icon} text-4xl text-accent`} aria-hidden="true" />
          <h2 className="mt-5 font-display text-2xl font-extrabold md:text-4xl">{certificationsCommitment.title}</h2>
          <p className="mt-4 leading-relaxed text-slate-600 md:text-lg">{certificationsCommitment.description}</p>
        </Reveal>
      </section>

      <QuoteBanner />

      {viewer && (
        <ImageLightbox
          isOpen
          imageSrc={viewer.slides[viewer.index].src}
          imageAlt={viewer.slides[viewer.index].title}
          onClose={() => setViewer(null)}
          onNext={() => step(1)}
          onPrev={() => step(-1)}
          currentIndex={viewer.index}
          totalImages={viewer.slides.length}
        />
      )}
    </div>
  );
}
