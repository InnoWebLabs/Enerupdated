import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const links = ['Services', 'Projects', 'Gallery', 'About'];
const sparks = [0, 40, 95, 140, 185, 230, 275, 320];

export default function NotFoundPage() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [on, setOn] = useState(false);

  useEffect(() => {
    document.title = 'Page not found - Enerquest Solutions';
  }, []);

  // Flipping the breaker restores power, then takes the visitor home.
  useEffect(() => {
    if (!on) return;
    const id = setTimeout(() => navigate('/'), 1200);
    return () => clearTimeout(id);
  }, [on, navigate]);

  return (
    <section className={`nf hero-grid-bg relative flex min-h-screen items-center overflow-hidden bg-ink pb-16 pt-32 text-center text-white ${on ? 'nf-on' : ''}`}>
      <div aria-hidden="true" className="nf-floor" />
      <div className="wrap relative animate-fade-in-up">
        <p className="eyebrow text-orange-300">{on ? 'Power restored' : 'Error 404 · Open circuit'}</p>

        <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-2 font-display text-[7rem] font-extrabold leading-none sm:text-[11rem] md:gap-6 md:text-[15rem]">
          <span className="nf-digit">4</span>
          {/* The zero is a broken ring with current arcing across the gap. */}
          <span className="relative block h-[0.72em] w-[0.66em]">
            <span className="nf-ring" />
            <i className="fas fa-bolt nf-bolt absolute inset-0 m-auto h-fit w-fit text-[0.34em]" />
            <span className="absolute right-[14%] top-[14%]">
              {sparks.map((deg, i) => (
                <span key={deg} className="nf-spark" style={{ ['--a' as string]: `${deg}deg`, animationDelay: `${(i % 4) * 0.23}s` }} />
              ))}
            </span>
          </span>
          <span className="nf-digit" style={{ animationDelay: '1.3s' }}>4</span>
        </div>

        <h1 className="mt-6 font-display text-3xl font-extrabold md:text-5xl">
          This line <span className="text-gradient-current">isn't energised.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          There is no page at <code className="break-all rounded bg-white/10 px-2 py-0.5 text-orange-200">{pathname}</code>. It may have moved, or the address has a typo.
        </p>

        <button
          role="switch"
          aria-checked={on}
          onClick={() => setOn(true)}
          className="glow-card mx-auto mt-8 flex items-center gap-4 rounded-full py-2 pl-2 pr-6 font-semibold transition hover:border-orange-400"
        >
          <span className={`relative h-9 w-16 rounded-full transition-colors duration-300 ${on ? 'bg-green-500' : 'bg-slate-600'}`}>
            <span className={`absolute top-1 h-7 w-7 rounded-full bg-white shadow-lg transition-all duration-300 ${on ? 'left-8' : 'left-1'}`} />
          </span>
          {on ? 'Taking you home...' : 'Reset the breaker'}
        </button>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-accent justify-center !rounded-full">
            <i className="fas fa-home" aria-hidden="true" /> Back to home
          </Link>
          <Link to="/contact" className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 font-semibold transition-colors hover:bg-white/10">
            Contact us
          </Link>
        </div>

        <nav aria-label="Popular pages" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          {links.map((l) => (
            <Link key={l} to={`/${l.toLowerCase()}`} className="hover:text-orange-300">
              {l}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
