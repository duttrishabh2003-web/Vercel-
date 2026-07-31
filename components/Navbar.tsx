"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const sections = [
  { label: "HOME", href: "#hero", id: "hero" },
  { label: "THE PLACE", href: "#place", id: "place" },
  { label: "STORY", href: "#story", id: "story" },
  { label: "COMMUNITY", href: "#community", id: "community" },
  { label: "EVENTS", href: "/events.html" },
  { label: "ARCHIVE", href: "#archive", id: "archive" },
  { label: "VENUE", href: "#venue", id: "venue" },
  { label: "PEOPLE", href: "#people", id: "people" },
  { label: "CONTACT", href: "#contact", id: "contact" },
  { label: "LOGIN", href: "/login.html" },
];

function normalizePath(p: string) {
  return p.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
}

function resolveHref(pathname: string, href: string) {
  if (href.startsWith("/")) return href;
  if (normalizePath(pathname) === "/") return href;
  return `/${href}`;
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (normalizePath(pathname) !== "/") return;

    const sectionEls = sections.filter((s) => s.id).map((s) => document.getElementById(s.id as string));
    const valid = sectionEls.filter(Boolean) as HTMLElement[];
    if (valid.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        const top = visible.reduce((a, b) => (a.intersectionRatio > b.intersectionRatio ? a : b));
        setActiveId(top.target.id);
      },
      { threshold: [0.2, 0.4, 0.6, 0.8], rootMargin: "-100px 0px -40% 0px" }
    );

    valid.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (s: (typeof sections)[0]) => {
    if (s.href.startsWith("/")) return normalizePath(pathname) === normalizePath(s.href);
    return normalizePath(pathname) === "/" && activeId === s.id;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 text-ink backdrop-blur-md border-b border-ink/5"
          : "bg-transparent text-cream"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5">
        <Link
          href="/"
          className="font-serif text-lg md:text-xl tracking-wide"
          data-cursor="HOME"
        >
          SUBARNABANIK
        </Link>

        <nav className="hidden xl:flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] bg-black/5 dark:bg-white/5 rounded-full px-2 py-1.5 backdrop-blur-sm">
          {sections.map((s) => (
            <Link
              key={s.label}
              href={resolveHref(pathname, s.href)}
              className={`relative px-4 py-2 rounded-full transition-all duration-300 ${
                isActive(s)
                  ? "bg-ink text-cream"
                  : "hover:text-brass hover:bg-black/5"
              }`}
              data-cursor={s.label}
            >
              {s.label}
              {isActive(s) && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brass" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href={resolveHref(pathname, "#contact")}
            className={`px-5 py-2 text-[10px] uppercase tracking-[0.2em] border rounded-full transition-colors ${
              scrolled
                ? "border-ink text-ink hover:bg-ink hover:text-cream"
                : "border-brass text-brass hover:bg-brass hover:text-ink"
            }`}
            data-cursor="JOIN"
          >
            BECOME A MEMBER
          </Link>
        </div>

        <button
          className="xl:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-ink text-cream p-6 flex flex-col gap-2 border-t border-cream/10">
          {sections.map((s) => (
            <Link
              key={s.label}
              href={resolveHref(pathname, s.href)}
              className={`text-sm uppercase tracking-widest py-3 border-b border-cream/10 ${
                isActive(s) ? "text-brass" : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {s.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
