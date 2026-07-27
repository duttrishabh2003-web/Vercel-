"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const panels = [
  { title: "A PLACE TO GATHER", desc: "Spaces where the community meets, connects and continues traditions." },
  { title: "A PLACE TO CELEBRATE", desc: "Milestones, festivals and ceremonies shared across generations." },
  { title: "A PLACE TO REMEMBER", desc: "Where memory is kept alive through stories, photographs and events." },
  { title: "A PLACE TO BELONG", desc: "A sense of home carried forward by those who share it." },
];

export default function LivingInstitution() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".institution-panel").forEach((panel) => {
        gsap.from(panel.querySelectorAll(".panel-text"), {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 65%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="living" ref={ref} className="bg-ink text-cream">
      <div className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-32 text-center border-b border-cream/10">
        <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-6">A LIVING INSTITUTION</p>
        <h2 className="font-serif text-4xl md:text-7xl max-w-4xl leading-[0.95]">
          MORE THAN A VENUE.
        </h2>
      </div>

      {panels.map((p, i) => (
        <div
          key={p.title}
          className="institution-panel min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-20 text-center"
        >
          <span className="panel-text text-cream/40 text-sm font-mono mb-4">0{i + 1}</span>
          <h3 className="panel-text font-serif text-3xl md:text-5xl lg:text-6xl mb-6 max-w-3xl">
            {p.title}
          </h3>
          <p className="panel-text text-cream/70 max-w-xl leading-relaxed">{p.desc}</p>
        </div>
      ))}

      <div className="min-h-[60vh] flex items-center justify-center px-6 md:px-12 py-20 text-center bg-heritage/30">
        <p className="panel-text font-serif text-2xl md:text-4xl max-w-4xl text-cream/90 leading-snug">
          Subarnabanik Samaj of Calcutta represents a community space where social life, culture, gathering and memory intersect.
        </p>
      </div>
    </section>
  );
}
