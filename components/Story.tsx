"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stages = [
  "COMMUNITY ROOTS",
  "CENTRAL KOLKATA",
  "THE SAMAJ",
  "SOCIAL GATHERINGS",
  "CULTURAL PROGRAMMES",
  "FORMAL EVENTS",
  "COMPETITIVE EVENTS",
  "TODAY",
];

export default function Story() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const getWidth = () => track.scrollWidth - window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -getWidth(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getWidth()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="relative h-screen bg-paper overflow-hidden">
      <div className="absolute top-0 left-0 right-0 pt-24 pb-10 px-6 md:px-12 z-10">
        <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">THE STORY</p>
        <h2 className="font-serif text-4xl md:text-6xl text-ink">A STORY STILL BEING WRITTEN.</h2>
      </div>

      <div ref={trackRef} className="absolute top-0 left-0 flex items-center h-full pl-6 md:pl-12 pt-32 gap-8 md:gap-16">
        {stages.map((stage, i) => (
          <div
            key={stage}
            className="flex-shrink-0 w-[70vw] md:w-[40vw] h-[60vh] flex flex-col justify-between p-8 border border-ink/10 bg-cream rounded-sm"
            data-cursor="OPEN"
          >
            <span className="text-cream/80">
              <span className="text-6xl font-serif text-brass">0{i + 1}</span>
            </span>
            <div>
              <h3 className="font-serif text-2xl md:text-4xl text-ink mb-4">{stage}</h3>
              <p className="text-sm text-ink/60 leading-relaxed">
                {i === stages.length - 1
                  ? "The Subarnabanik Samaj continues to be part of Kolkata’s living community story."
                  : "ARCHIVAL RECORD TO BE DOCUMENTED"}
              </p>
            </div>
          </div>
        ))}

        <div className="flex-shrink-0 w-[70vw] md:w-[40vw] h-[60vh] flex flex-col justify-center p-8 bg-ink text-cream rounded-sm mr-20">
          <h3 className="font-serif text-2xl md:text-4xl mb-4">THE ARCHIVE IS STILL GROWING</h3>
          <p className="text-sm text-cream/70 mb-8">Help us document what we remember. Contribute photographs, documents and stories.</p>
          <a href="#contact" className="inline-block self-start px-6 py-3 border border-brass text-brass text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-brass hover:text-ink transition-colors">
            CONTRIBUTE TO THE ARCHIVE
          </a>
        </div>
      </div>
    </section>
  );
}
