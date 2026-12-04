import { partnerLogos } from "../data/partnerLogos.ts";

export default function LogoCarousel() {
  return (
    <section className="overflow-hidden border-b border-slate-200 py-12">
      <h2 className="eyebrow mb-8 px-4 text-center text-slate-500">Trusted by industry leaders</h2>
      <div className="marquee [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        {/* Two identical halves so the -50% slide loops seamlessly. */}
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-14 pr-14" aria-hidden={copy === 1}>
              {partnerLogos.map((logo) => (
                <img key={logo.name} src={logo.src} alt={logo.name} className="h-11 w-auto max-w-36 object-contain" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
