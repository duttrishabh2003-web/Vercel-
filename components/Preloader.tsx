"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1800;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(p);
      if (p < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          gsap.to(".preloader", {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            onComplete: onDone,
          });
        }, 400);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-cream">
      <div className="w-40 h-px bg-cream/20 overflow-hidden mb-10">
        <div
          className="h-full bg-brass transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
      <h1 className="font-serif text-2xl md:text-4xl tracking-wide text-center">
        SUBARNABANIK SAMAJ OF CALCUTTA
      </h1>
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-cream/60">
        Kolkata · India
      </p>
      <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-cream/40">
        Entering the archive
      </p>
      <div className="absolute bottom-10 font-mono text-xs text-cream/50 tabular-nums">
        {String(progress).padStart(2, "0")} — 100
      </div>
    </div>
  );
}
