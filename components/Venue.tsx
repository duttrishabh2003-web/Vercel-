"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const uses = [
  "Cultural programmes",
  "Community events",
  "Family gatherings",
  "Weddings & receptions",
  "Engagements & anniversaries",
  "Naming ceremonies",
  "Birthday functions",
  "Annual functions",
];

export default function Venue() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".venue-image", { scale: 0.95, opacity: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      gsap.from(".venue-fade", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="venue" ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-cream">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="venue-image relative aspect-[4/3] overflow-hidden rounded-sm border border-ink/10">
          <Image src="/images/interior.png" alt="Venue interior" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          <div className="absolute bottom-4 left-4 bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-wider text-ink/70">Reference image · Interior</div>
        </div>
        <div>
          <p className="venue-fade text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">VENUE</p>
          <h2 className="venue-fade font-serif text-4xl md:text-6xl text-ink mb-6">A SPACE FOR GATHERING.</h2>
          <p className="venue-fade text-ink/70 leading-relaxed mb-8">
            A versatile community space used for cultural, social and family occasions.
          </p>

          <div className="venue-fade grid grid-cols-2 gap-3 mb-10">
            {uses.map((u) => (
              <div key={u} className="flex items-center gap-2 text-sm text-ink/80">
                <span className="w-1.5 h-1.5 rounded-full bg-brass" />
                {u}
              </div>
            ))}
          </div>

          <div className="venue-fade space-y-4 text-sm text-ink/60 border-t border-ink/10 pt-6">
            <p>Capacity may accommodate approximately <span className="text-ink">80–150 guests depending on setup</span>, where appropriately qualified.</p>
            <p>Potential facilities may include indoor event space, around two rooms, food options, decoration assistance, DJ and event support. Please reconfirm directly with the Samaj before booking.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
