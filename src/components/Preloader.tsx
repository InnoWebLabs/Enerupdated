import logo from '../public/images/enerquestlogo.png';

// The same grid-to-machine path as the home page hero.
const stages = ['bolt', 'toggle-on', 'plug', 'th-large', 'industry'];

type PreloaderProps = {
  isVisible: boolean;
};

export default function Preloader({ isVisible }: PreloaderProps) {
  return (
    <div
      role="status"
      aria-label="Loading Enerquest Solutions"
      className={`hero-grid-bg fixed inset-0 z-[9999] flex items-center justify-center bg-ink px-6 text-white transition-all duration-700 ease-in-out ${
        isVisible ? 'visible translate-y-0' : 'invisible -translate-y-full'
      }`}
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <div className="preload-mark relative flex h-32 w-32 items-center justify-center">
          <img src={logo} alt="" className="relative h-24 w-24 rounded-full bg-white object-contain p-3" />
        </div>

        <p className="mt-8 font-display text-2xl font-extrabold sm:text-3xl">
          Enerquest <span className="text-gradient-current">Solutions</span>
        </p>
        <p className="eyebrow mt-2 text-slate-400">From grid to machine</p>

        <div aria-hidden="true" className="relative mt-10 flex w-full justify-between">
          <span className="absolute inset-x-4 top-1/2 h-0.5 -translate-y-1/2 bg-white/15">
            <span className="preload-line block h-full bg-gradient-to-r from-accent to-orange-300" />
          </span>
          {stages.map((icon, i) => (
            <span
              key={icon}
              className="preload-node relative flex h-9 w-9 items-center justify-center rounded-full border border-orange-300 bg-accent text-xs"
              style={{ animationDelay: `${i * 0.32}s` }}
            >
              <i className={`fas fa-${icon}`} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
