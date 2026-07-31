"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { events } from "@/data/events";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Events() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".event-row", { x: -40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="events" ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-cream">
      <div className="mb-16">
        <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">EVENTS</p>
        <h2 className="font-serif text-4xl md:text-6xl text-ink">WHERE THE COMMUNITY COMES TOGETHER.</h2>
      </div>

      <div className="space-y-1">
        {events.map((ev, i) => (
          <div
            key={ev.title}
            className="event-row group border-t border-ink/10 py-8 md:py-12 grid md:grid-cols-12 gap-6 items-start transition-colors hover:bg-ivory"
          >
            <div className="md:col-span-1 text-brass font-mono">0{i + 1}</div>
            <div className="md:col-span-3">
              <p className="text-xs uppercase tracking-widest text-ink/50 mb-1">Date</p>
              <p className="font-serif text-xl text-ink">{ev.date}</p>
            </div>
            <div className="md:col-span-5">
              <h3 className="font-serif text-2xl md:text-3xl text-ink mb-2">{ev.title}</h3>
              <div className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-500">
                <p className="pt-2 text-ink/70 text-sm leading-relaxed">{ev.purpose}</p>
              </div>
            </div>
            <div className="md:col-span-3 text-right md:text-right text-left">
              <p className="text-xs uppercase tracking-widest text-ink/50">Organiser</p>
              <p className="text-sm text-ink mb-2">{ev.organiser}</p>
              <p className="text-xs uppercase tracking-widest text-ink/50">Venue</p>
              <p className="text-sm text-ink">{ev.venue}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 md:p-10 bg-heritage text-cream rounded-sm border border-cream/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-2">EVENT DOWNLOAD</p>
            <h3 className="font-serif text-3xl md:text-4xl mb-1">ACC.</h3>
            <p className="text-cream/60 text-sm">Download the event file.</p>
          </div>
          <a
            href="/downloads/acc.jpg"
            download="acc.jpg"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
          >
            <Download size={14} /> DOWNLOAD NOW
          </a>
        </div>
      </div>

      <p className="mt-12 text-ink/50 text-sm italic">
        UPCOMING EVENTS WILL APPEAR HERE AS THEY ARE CONFIRMED.
      </p>

      <div className="mt-10">
        <Link
          href="/events.html"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-cream text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-maroon transition-colors"
        >
          VIEW ALL EVENTS & MORE <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mt-24 border-t border-ink/10 pt-16">
        <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">ABHIJIT CHAKRABORTY</p>
        <h3 className="font-serif text-3xl md:text-5xl text-ink mb-6">Remembered through the bridge community.</h3>
        <p className="max-w-2xl text-ink/70 leading-relaxed">
          The Samaj has hosted the Abhijit Chakraborty Memorial Swiss Teams event organised in his memory.
        </p>
      </div>
    </section>
  );
}
