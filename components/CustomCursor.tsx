"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";

function getTouch() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0;
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);
  const isTouch = useSyncExternalStore(
    typeof window === "undefined" ? () => () => {} : () => () => {},
    typeof window === "undefined" ? () => false : getTouch,
    () => false
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setHidden(false);
      const x = e.clientX;
      const y = e.clientY;
      gsap.to(dotRef.current, { x, y, duration: 0.1, ease: "power2.out" });
      gsap.to(labelRef.current, { x, y, duration: 0.18, ease: "power2.out" });
    };

    const onEnter = (e: Event) => {
      const target = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      const text = target?.dataset.cursor || "";
      setLabel(text);
      gsap.to(dotRef.current, { scale: text ? 0 : 1, duration: 0.2 });
      gsap.to(labelRef.current, { scale: text ? 1 : 0, duration: 0.2 });
    };

    const onLeave = () => {
      setLabel("");
      gsap.to(dotRef.current, { scale: 1, duration: 0.2 });
      gsap.to(labelRef.current, { scale: 0, duration: 0.2 });
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter, true);
    document.addEventListener("mouseout", onLeave, true);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter, true);
      document.removeEventListener("mouseout", onLeave, true);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`pointer-events-none fixed top-0 left-0 z-[99] -ml-1 -mt-1 w-2 h-2 rounded-full bg-brass mix-blend-difference transition-opacity ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
        style={{ transform: "translate(-100px, -100px)" }}
      />
      <div
        ref={labelRef}
        className="pointer-events-none fixed top-0 left-0 z-[99] -ml-12 -mt-12 flex h-24 w-24 items-center justify-center rounded-full border border-brass/60 bg-ink/80 text-[10px] uppercase tracking-widest text-cream backdrop-blur-sm scale-0"
        style={{ transform: "translate(-100px, -100px)" }}
      >
        {label}
      </div>
    </>
  );
}
