"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { archiveItems } from "@/data/archive";
import ArchiveViewer from "./ArchiveViewer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const categories = ["ALL", "PHOTOGRAPHS", "DOCUMENTS", "EVENTS", "PEOPLE", "MEMORIES", "POSTERS", "HISTORICAL RECORDS"];

export default function Archive() {
  const [filter, setFilter] = useState("ALL");
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const filtered = useMemo(
    () => (filter === "ALL" ? archiveItems : archiveItems.filter((i) => i.category === filter)),
    [filter]
  );

  const selectedItem = filtered[selected] ?? archiveItems[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".archive-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [filter]);

  const openIndex = (idx: number) => {
    setOpen(true);
    setSelected(idx);
  };

  const next = () => setSelected((s) => (s + 1) % filtered.length);
  const prev = () => setSelected((s) => (s - 1 + filtered.length) % filtered.length);

  return (
    <section id="archive" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-paper">
      <div className="mb-12 md:mb-16">
        <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">DIGITAL ARCHIVE</p>
        <h2 className="font-serif text-4xl md:text-6xl text-ink mb-4">PRESERVING WHAT WE REMEMBER</h2>
        <p className="max-w-xl text-ink/60 leading-relaxed">
          A growing collection of photographs, documents, events and memories that tell the story of the community.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 text-[10px] uppercase tracking-[0.15em] rounded-full border transition-colors ${
              filter === c ? "bg-ink text-cream border-ink" : "bg-transparent text-ink/70 border-ink/20 hover:border-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => openIndex(idx)}
            className="archive-card group relative aspect-[4/5] overflow-hidden rounded-sm bg-cream border border-ink/5 cursor-pointer"
            data-cursor="OPEN"
          >
            {item.image ? (
              <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-ivory text-ink/30 text-xs uppercase tracking-widest p-6 text-center">
                ARCHIVE PLACEHOLDER
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <p className="text-[10px] text-brass uppercase tracking-widest mb-1">{item.category}</p>
              <h3 className="font-serif text-lg text-cream mb-1">{item.title}</h3>
              <p className="text-[10px] text-cream/60">{item.year}</p>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <ArchiveViewer item={selectedItem} onClose={() => setOpen(false)} onNext={next} onPrev={prev} />
      )}
    </section>
  );
}
