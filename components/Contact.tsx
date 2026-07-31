"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Copy, Check } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const address = "SUBARNABANIK SAMAJ OF CALCUTTA\n47 Ganesh Chandra Avenue\nChandni Chowk\nBowbazar\nKolkata, West Bengal 700013\nIndia";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-fade", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 75%" } });
      gsap.from(".contact-card", { y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: ".contact-cards", start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-heritage text-cream">
      <div className="max-w-4xl">
        <p className="contact-fade text-brass text-[10px] uppercase tracking-[0.25em] mb-4">CONTACT</p>
        <h2 className="contact-fade font-serif text-5xl md:text-7xl mb-2">COME TOGETHER.</h2>
        <h3 className="contact-fade font-serif text-3xl md:text-5xl text-cream/70 mb-12">THE DOOR IS OPEN.</h3>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="contact-fade">
            <div className="flex items-start gap-3 mb-8">
              <MapPin className="text-brass shrink-0 mt-1" size={20} />
              <address className="not-italic text-cream/90 leading-relaxed whitespace-pre-line">
                {address}
              </address>
            </div>
            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={copy}
                className="inline-flex items-center gap-2 px-5 py-2 border border-cream/30 text-cream text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream/10 transition-colors"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "COPIED" : "COPY ADDRESS"}
              </button>
              <a
                href="https://www.openstreetmap.org/?mlat=22.5715&mlon=88.3639#map=17/22.5715/88.3639"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
              >
                GET DIRECTIONS
              </a>
            </div>
            <p className="contact-fade text-cream/50 text-sm">
              Official phone and email must be verified. Please contact the Samaj directly or check public listings.
            </p>
          </div>

          <div className="contact-cards space-y-6">
            <a href="#venue" className="contact-card block p-6 bg-ink/30 border border-cream/10 rounded-sm hover:bg-ink/50 transition-colors">
              <p className="text-brass text-[10px] uppercase tracking-widest mb-1">VISIT</p>
              <p className="text-cream font-serif text-xl">Plan a visit to the Samaj</p>
            </a>
            <a href="#events" className="contact-card block p-6 bg-ink/30 border border-cream/10 rounded-sm hover:bg-ink/50 transition-colors">
              <p className="text-brass text-[10px] uppercase tracking-widest mb-1">EVENT ENQUIRY</p>
              <p className="text-cream font-serif text-xl">Ask about events and venue hire</p>
            </a>
            <a href="#memory" className="contact-card block p-6 bg-ink/30 border border-cream/10 rounded-sm hover:bg-ink/50 transition-colors">
              <p className="text-brass text-[10px] uppercase tracking-widest mb-1">CONTACT</p>
              <p className="text-cream font-serif text-xl">Share a memory or get in touch</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
