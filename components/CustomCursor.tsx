"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";

function getFinePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  const onChange = () => callback();
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);
  const isFinePointer = useSyncExternalStore(
    typeof window === "undefined" ? () => () => {} : subscribeFinePointer,
    typeof window === "undefined" ? () => false : getFinePointer,
    () => false
  );

  useEffect(() => {
    if (!isFinePointer) return;

    document.documentElement.classList.add("cursor-enabled");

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
      document.documentElement.classList.remove("cursor-enabled");
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter, true);
      document.removeEventListener("mouseout", onLeave, true);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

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
