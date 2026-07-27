"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sections = [
  { id: "hero", label: "01 INTRO" },
  { id: "place", label: "02 PLACE" },
  { id: "story", label: "03 STORY" },
  { id: "community", label: "04 COMMUNITY" },
  { id: "events", label: "05 EVENTS" },
  { id: "archive", label: "06 ARCHIVE" },
  { id: "visit", label: "07 VISIT" },
];

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollProgress() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const triggers = sections.map(({ id }) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => self.isActive && setActive(id),
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-6 items-end">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`text-[10px] uppercase tracking-widest transition-colors text-right ${
            active === id ? "text-brass" : "text-ink/40 hover:text-ink"
          }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
