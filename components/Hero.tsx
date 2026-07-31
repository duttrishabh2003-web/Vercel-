"use client";

import Image from "next/image";
import { MapPin, Building2, Users, Heart } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.2 });
      gsap.from(".hero-meta", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.8 });
      gsap.from(".hero-bottom", { y: 40, opacity: 0, duration: 1, ease: "power2.out", delay: 1 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 z-0" data-cursor="EXPLORE">
        <Image
          src="/images/sign.png"
          alt="Subarnabanik Samaj of Calcutta building facade"
          fill
          priority
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/40" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between px-6 md:px-12 lg:px-20 pt-28 pb-10">
        <div className="flex-1 flex flex-col justify-center max-w-4xl">
          <p className="hero-meta text-brass text-[10px] uppercase tracking-[0.25em] mb-6">
            Subarnabanik Samaj of Calcutta
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream leading-[0.95] mb-8">
            <span className="hero-line block">WHERE COMMUNITY</span>
            <span className="hero-line block">
              BECOMES{" "}
              <span className="text-brass">HERITAGE.</span>
            </span>
          </h1>
          <p className="hero-line max-w-xl text-cream/80 text-sm md:text-base leading-relaxed mb-10">
            One place. Many generations. A living story of community, culture
            and continuity in the heart of Kolkata.
          </p>
          <div className="hero-line flex flex-wrap gap-4">
            <a
              href="#story"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
              data-cursor="START"
            >
              DISCOVER OUR STORY
            </a>
            <button
              onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 border border-cream/30 text-cream text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream/10 transition-colors"
              data-cursor="PLAY"
            >
              WATCH INTRO
            </button>
          </div>
        </div>

        <div className="hero-bottom grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-cream/10 pt-6">
          <div className="flex items-start gap-3">
            <MapPin className="text-brass shrink-0 mt-1" size={18} />
            <div>
              <p className="text-[10px] text-cream/50 uppercase tracking-wider">Address</p>
              <p className="text-cream text-sm">47 Ganesh Chandra Avenue, Kolkata</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Building2 className="text-brass shrink-0 mt-1" size={18} />
            <div>
              <p className="text-[10px] text-cream/50 uppercase tracking-wider">Established</p>
              <p className="text-cream text-sm">ARCHIVAL RECORD TO BE DOCUMENTED</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="text-brass shrink-0 mt-1" size={18} />
            <div>
              <p className="text-[10px] text-cream/50 uppercase tracking-wider">Our Mission</p>
              <p className="text-cream text-sm">Preserve and celebrate community heritage.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Heart className="text-brass shrink-0 mt-1" size={18} />
            <div>
              <p className="text-[10px] text-cream/50 uppercase tracking-wider">Our Vision</p>
              <p className="text-cream text-sm">A living archive for future generations.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-6 z-10 text-cream/60">
        <a href="#" aria-label="Facebook" className="hover:text-brass">FB</a>
        <a href="#" aria-label="Instagram" className="hover:text-brass">IG</a>
        <a href="#contact" aria-label="Email" className="hover:text-brass">@</a>
      </div>

      <div className="absolute left-6 md:left-12 bottom-10 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 z-10 hidden lg:block text-cream/50">
        <p className="text-[10px] uppercase tracking-widest [writing-mode:vertical-rl] rotate-180">
          Scroll to explore
        </p>
      </div>
    </section>
  );
}
