"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Place() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".place-title", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } });
      gsap.from(".place-map", { scale: 0.95, opacity: 0, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: ".place-map", start: "top 75%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="place" ref={sectionRef} className="relative py-32 px-6 md:px-12 lg:px-20 bg-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <Image src="/images/interior.png" alt="" fill className="object-cover" sizes="100vw" />
      </div>
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">THE PLACE</p>
          <h2 className="place-title font-serif text-4xl md:text-6xl text-ink mb-6">
            47 Ganesh Chandra Avenue
          </h2>
          <p className="place-title font-serif text-2xl md:text-3xl text-ink/70 mb-8">
            Bowbazar · Kolkata
          </p>
          <p className="text-ink/70 leading-relaxed max-w-md mb-10">
            A community space at the centre of central Kolkata, where generations have gathered, celebrated and remembered.
          </p>

          <div className="place-title flex flex-wrap gap-3 text-[10px] uppercase tracking-[0.18em] text-ink/60">
            {["MAP", "STREET", "ARCHITECTURE", "SUBARNABANIK SAMAJ"].map((t, i, arr) => (
              <span key={t} className="flex items-center gap-3">
                {t}
                {i < arr.length - 1 && <span className="text-brass">→</span>}
              </span>
            ))}
          </div>
        </div>

        <div className="place-map relative h-[400px] md:h-[520px] rounded-lg overflow-hidden border border-ink/10 shadow-2xl bg-paper">
          <iframe
            title="Subarnabanik Samaj location map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=88.358%2C22.5688%2C88.369%2C22.5742&layer=mapnik&marker=22.5715%2C88.3639"
            className="absolute inset-0 w-full h-full border-0 grayscale-[30%]"
            loading="lazy"
          />
          <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur px-3 py-2 text-[10px] uppercase tracking-wider text-ink/70">
            Contextual map · Central Kolkata
          </div>
        </div>
      </div>
    </section>
  );
}
