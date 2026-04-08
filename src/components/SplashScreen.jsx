import { useEffect, useState } from "react";

export default function SplashScreen({ onStart, onSkip }) {
  const [showGlow, setShowGlow] = useState(false);
  const [showBars, setShowBars] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowGlow(true), 100);
    const t2 = setTimeout(() => setShowBars(true), 250);
    const t3 = setTimeout(() => setShowTitle(true), 850);
    const t4 = setTimeout(() => setShowSubtitle(true), 1200);
    const t5 = setTimeout(() => setShowButtons(true), 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#000000,#040404,#000000)]" />

      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          showGlow ? "opacity-100 scale-100" : "opacity-0 scale-110"
        } bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.18),transparent_24%),radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.05),transparent_16%)]`}
      />

      <div className="absolute inset-0 flex items-center justify-center gap-3">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className={`h-[60vh] w-4 origin-center rounded-full bg-gradient-to-b from-red-800 via-red-500 to-red-950 shadow-[0_0_28px_rgba(239,68,68,0.45)] transition-all duration-700 ${
              showBars
                ? "translate-y-0 scale-y-100 opacity-100"
                : "translate-y-8 scale-y-50 opacity-0"
            }`}
            style={{
              transitionDelay: `${i * 90}ms`,
              filter: "blur(0.2px)",
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-red-400/10 to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div
          className={`transition-all duration-700 ${
            showTitle ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h1
            className="text-center text-5xl font-black tracking-[0.22em] text-white md:text-7xl"
            style={{
              textShadow:
                "0 0 24px rgba(239,68,68,0.32), 0 0 48px rgba(239,68,68,0.14)",
            }}
          >
            SYSTEM DESIGN
          </h1>

          <h1
            className="mt-3 text-center text-4xl font-semibold tracking-[0.3em] text-red-400 md:text-6xl"
            style={{
              textShadow:
                "0 0 16px rgba(248,113,113,0.28), 0 0 30px rgba(239,68,68,0.12)",
            }}
          >
            VISUALIZER
          </h1>
        </div>

        <p
          className={`mt-8 text-center text-xs uppercase tracking-[0.42em] text-zinc-300 transition-all duration-700 md:text-sm ${
            showSubtitle
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          Turn Concepts Into Scalable Architecture
        </p>

        <div
          className={`mt-10 flex flex-col items-center gap-4 transition-all duration-700 ${
            showButtons ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <button
            onClick={onStart}
            className="rounded-full bg-red-600 px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(220,38,38,0.35)] transition duration-200 hover:scale-[1.02] hover:bg-red-500 active:scale-[0.99]"
          >
            Get Started
          </button>

          <button
            onClick={onSkip}
            className="text-xs uppercase tracking-[0.25em] text-zinc-400 transition hover:text-zinc-200"
          >
            Skip Intro
          </button>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_220px_rgba(0,0,0,0.96)]" />
    </div>
  );
}