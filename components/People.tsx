"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const roles = [
  "President",
  "Secretary",
  "Treasurer",
  "Executive Committee",
  "Membership",
];

export default function People() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".people-fade", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      gsap.from(".people-card", { y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".people-grid", start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="people" ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ink text-cream">
      <div className="max-w-4xl">
        <p className="people-fade text-brass text-[10px] uppercase tracking-[0.25em] mb-4">PEOPLE / LEADERSHIP</p>
        <h2 className="people-fade font-serif text-4xl md:text-6xl mb-12">THE PEOPLE BEHIND THE COMMUNITY</h2>

        <div className="people-grid grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {roles.map((r) => (
            <div key={r} className="people-card p-6 border border-cream/10 rounded-sm">
              <p className="text-xs uppercase tracking-widest text-cream/50 mb-2">{r}</p>
              <p className="font-serif text-2xl text-cream">TO BE CONFIRMED</p>
            </div>
          ))}
        </div>

        <p className="people-fade text-cream/70 leading-relaxed max-w-2xl mb-10">
          Help us make the official community directory. If you have verified information about the committee or membership, please share it with us.
        </p>
        <a href="#contact" className="people-fade inline-block px-6 py-3 border border-brass text-brass text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-brass hover:text-ink transition-colors">
          Help us make the official community directory
        </a>
      </div>

      <div className="people-fade mt-24 pt-16 border-t border-cream/10">
        <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">COMMUNITY WELLBEING</p>
        <p className="text-cream/70 leading-relaxed max-w-2xl">
          Other directories list a healthcare place at this address. We should check directly to see how it is related to Subarnabanik Samaj.
        </p>
      </div>
    </section>
  );
}
