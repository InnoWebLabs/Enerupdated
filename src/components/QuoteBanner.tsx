import { Link } from 'react-router-dom';
import { Reveal } from './motion';

export default function QuoteBanner() {
  return (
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
  );
}
