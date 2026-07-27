"use client";

import Image from "next/image";
import { useEffect } from "react";
import { X } from "lucide-react";
import type { ArchiveItem } from "@/data/archive";

export default function ArchiveViewer({
  item,
  onClose,
  onNext,
  onPrev,
}: {
  item: ArchiveItem;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-[90] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Archive item: ${item.title}`}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-cream/70 hover:text-cream"
        aria-label="Close viewer"
      >
        <X size={32} />
      </button>

      <div
        className="grid md:grid-cols-2 gap-8 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-cream rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[400px] bg-paper">
          {item.image ? (
            <Image src={item.image} alt={item.title} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-ink/40 text-center p-8">
              <p className="text-sm uppercase tracking-widest">ARCHIVE PLACEHOLDER</p>
            </div>
          )}
        </div>
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <span className="text-[10px] text-maroon uppercase tracking-[0.2em] mb-4">{item.category}</span>
          <h2 className="font-serif text-3xl md:text-4xl text-ink mb-4">{item.title}</h2>
          <p className="text-ink/70 leading-relaxed mb-6">{item.description}</p>
          <div className="space-y-3 text-sm">
            <p><span className="text-ink/40">Year:</span> {item.year}</p>
            <p><span className="text-ink/40">Source:</span> {item.source}</p>
          </div>
          <div className="flex gap-4 mt-8">
            <button onClick={onPrev} className="px-5 py-2 border border-ink text-ink text-[10px] uppercase tracking-widest rounded-full hover:bg-ink hover:text-cream transition-colors">PREV</button>
            <button onClick={onNext} className="px-5 py-2 border border-ink text-ink text-[10px] uppercase tracking-widest rounded-full hover:bg-ink hover:text-cream transition-colors">NEXT</button>
          </div>
        </div>
      </div>
    </div>
  );
}
