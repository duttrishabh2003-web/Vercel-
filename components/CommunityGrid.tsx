"use client";

import Image from "next/image";
import { useState } from "react";

const items = [
  { num: "01", word: "COMMUNITY", desc: "Spaces where people meet, connect and continue traditions." },
  { num: "02", word: "CULTURE", desc: "Programmes, performances and practices that carry meaning." },
  { num: "03", word: "CELEBRATION", desc: "Moments marked and shared across generations." },
  { num: "04", word: "ORGANISATION", desc: "The structure that keeps a community moving forward." },
  { num: "05", word: "COMPETITION", desc: "Events that bring skill, sport and spirit together." },
  { num: "06", word: "MEMORY", desc: "The archive of people, places and stories." },
];

export default function CommunityGrid() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="community" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ivory">
      <div className="mb-12 md:mb-16">
        <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">THE COMMUNITY</p>
        <h2 className="font-serif text-3xl md:text-5xl text-ink">Pillars of who we are.</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-2 min-h-[500px]">
        {items.map((item, idx) => (
          <div
            key={item.word}
            onMouseEnter={() => setActive(idx)}
            onMouseLeave={() => setActive(null)}
            className={`relative overflow-hidden rounded-sm transition-all duration-700 ease-out flex items-end p-6 md:p-8 ${
              active === idx ? "md:flex-[3] bg-ink" : active !== null ? "md:flex-[0.8] bg-paper" : "md:flex-1 bg-paper"
            }`}
            data-cursor="OPEN"
          >
            <div className={`absolute inset-0 transition-opacity duration-700 ${active === idx ? "opacity-40" : "opacity-0"}`}>
              <Image
                src={idx % 2 === 0 ? "/images/sign.png" : "/images/interior.png"}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative z-10">
              <span className="text-[10px] text-brass block mb-2">{item.num}</span>
              <h3 className={`font-serif mb-3 transition-all duration-500 ${active === idx ? "text-3xl md:text-5xl text-cream" : "text-xl md:text-2xl text-ink"}`}>
                {item.word}
              </h3>
              <p className={`text-sm leading-relaxed transition-all duration-500 ${active === idx ? "text-cream/80 max-w-xs" : "text-ink/50 opacity-0 md:opacity-100"}`}>
                {active === idx ? item.desc : ""}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
