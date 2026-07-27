"use client";

import { useState } from "react";

const notes = [
  "MEMORIES TO BE ADDED",
  "PEOPLE TO BE REMEMBERED",
  "STORIES TO BE PRESERVED",
  "A PLACE FOR Tributes",
];

export default function MemoryWall() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="memory" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ivory relative overflow-hidden">
      <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">MEMORY WALL</p>
          <h2 className="font-serif text-4xl md:text-6xl text-ink mb-6">PEOPLE MAKE PLACES.</h2>
          <p className="text-ink/70 leading-relaxed max-w-md mb-10">
            Submit a memory, photograph, tribute or story. Each contribution is a paper note placed into a living archive.
          </p>

          <form onSubmit={onSubmit} className="space-y-4 max-w-md">
            <input
              type="text"
              placeholder="Your name (optional)"
              className="w-full bg-cream border border-ink/10 px-4 py-3 text-sm focus:outline-none focus:border-brass"
            />
            <textarea
              placeholder="Share a memory, story or tribute..."
              rows={5}
              className="w-full bg-cream border border-ink/10 px-4 py-3 text-sm focus:outline-none focus:border-brass"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-ink text-cream text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-maroon transition-colors"
            >
              {submitted ? "THANK YOU" : "PLACE IN ARCHIVE"}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {notes.map((note) => (
            <div
              key={note}
              className="p-6 bg-paper shadow-sm rotate-1 hover:rotate-0 transition-transform duration-300 min-h-[160px] flex items-center justify-center text-center"
            >
              <p className="font-serif text-xl text-ink/80">{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
