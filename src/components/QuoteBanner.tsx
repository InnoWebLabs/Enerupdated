import { Link } from 'react-router-dom';
import { Reveal } from './motion';

const action = 'glow-card group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-orange-400 sm:p-5';
const badge = 'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-orange-400 text-lg';
const arrow = 'fas fa-arrow-right ml-auto text-orange-300 transition-transform group-hover:translate-x-1';

export default function QuoteBanner() {
  return (
    <section className="py-16 md:py-24">
      <Reveal className="wrap">
        <div
          className="hero-grid-bg relative overflow-hidden rounded-3xl bg-ink text-white shadow-2xl shadow-ink/30"
        >
          <div aria-hidden="true" className="footer-current h-1" />
          <div aria-hidden="true" className="nf-floor" />
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />

          <div className="relative grid items-center gap-10 p-6 py-12 sm:p-10 lg:grid-cols-2 lg:p-16">
            <div>
              <p className="eyebrow text-orange-300">Let's switch it on</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-6xl">
                Have a project <span className="text-gradient-current block w-fit">in mind?</span>
              </h2>
              <p className="mt-5 max-w-md text-lg text-slate-300">Our engineers reply within 24 hours with next steps.</p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-200">
                {['Design', 'Supply', 'Install', 'Commission', 'Maintain'].map((step) => (
                  <li key={step} className="flex items-center gap-2">
                    <i className="fas fa-bolt text-orange-400" aria-hidden="true" /> {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <Link to="/contact" className="group flex items-center gap-4 rounded-2xl bg-gradient-to-r from-accent to-orange-500 p-4 shadow-xl shadow-orange-900/40 transition hover:-translate-y-0.5 hover:shadow-2xl sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-accent">
                  <i className="fas fa-paper-plane" aria-hidden="true" />
                </span>
                <span className="font-display text-xl font-extrabold">Request a Quote</span>
                <i className="fas fa-arrow-right ml-auto transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a href="tel:+919036727331" className={action}>
                <span className={badge}><i className="fas fa-phone" aria-hidden="true" /></span>
                <span>
                  <span className="block text-xs text-slate-400">Call us</span>
                  <span className="font-semibold">+91 90367 27331</span>
                </span>
                <i className={arrow} aria-hidden="true" />
              </a>
              <a href="mailto:info@enerquest.in" className={action}>
                <span className={badge}><i className="fas fa-envelope" aria-hidden="true" /></span>
                <span>
                  <span className="block text-xs text-slate-400">Email us</span>
                  <span className="font-semibold">info@enerquest.in</span>
                </span>
                <i className={arrow} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
