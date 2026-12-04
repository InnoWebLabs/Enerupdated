import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import fallbackImage from "../public/images/home/hero.jpg";

const stages = ["HT supply", "HT switchgear", "Transformer", "LT panels", "Your facility"];

export default function HeroSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    // Loaded on demand so three.js does not slow down the first paint.
    import("./SubstationScene")
      .then(({ mountSubstation }) => {
        if (!cancelled && sceneRef.current) cleanup = mountSubstation(sceneRef.current, setStage);
      })
      .catch(() => !cancelled && setFailed(true)); // no WebGL, or the chunk did not load
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <section className="hero-grid-bg relative flex min-h-[100svh] flex-col overflow-hidden bg-ink pt-20 text-white">
      {failed && (
        <>
          <img src={fallbackImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/75" />
        </>
      )}

      <div className="wrap animate-fade-in-up relative z-10 pt-6 text-center [@media(max-height:500px)]:pt-3">
        <p className="eyebrow text-orange-300">Government of Karnataka licensed · Bengaluru</p>
        <h1 className="mx-auto mt-4 max-w-4xl font-display text-[1.9rem] font-extrabold leading-[1.08] min-[360px]:text-4xl sm:text-5xl lg:text-[3.4rem] 2xl:text-7xl [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:text-3xl">
          We power industry, <span className="text-gradient-current">from grid to machine.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg [@media(max-height:500px)]:hidden">
          Class 1 electrical contractors for turnkey substations up to 11/33 kV, LT panels and automation.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/contact" className="btn-accent">
            Request a Quote <span aria-hidden="true">→</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-md border border-white/40 px-7 py-3.5 font-semibold transition-colors hover:bg-white hover:text-ink"
          >
            View Projects
          </Link>
        </div>
      </div>

      <div
        ref={sceneRef}
        role="img"
        aria-label="3D model of power flowing from an HT line through switchgear, a transformer and LT panels into a factory"
        className="relative min-h-[260px] flex-1 [@media(max-height:500px)]:min-h-[200px]"
      />

      {!failed && (
        <ol className="wrap relative grid grid-cols-5 gap-2 pb-24 sm:gap-3 sm:pb-6 sm:pr-20 xl:pr-8">
          {stages.map((name, i) => (
            <li
              key={name}
              className={`border-t-2 pt-3 text-center text-[10px] font-semibold leading-tight transition-colors duration-500 sm:text-sm ${
                i === stage ? "border-orange-400 text-white" : "border-white/15 text-slate-400"
              }`}
            >
              {name}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
