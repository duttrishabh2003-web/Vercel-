"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT US", href: "#place" },
  { label: "OUR WORK", href: "#community" },
  { label: "EVENTS & MORE", href: "/events" },
  { label: "ARCHIVE", href: "#archive" },
  { label: "GALLERY", href: "#venue" },
  { label: "CONTACT", href: "#contact" },
];

function resolveHref(pathname: string, href: string) {
  if (href.startsWith("/")) return href;
  if (pathname === "/") return href;
  return `/${href}`;
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 text-ink backdrop-blur-md border-b border-ink/5"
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

        <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.18em]">
          {links.map((l) => (
            <Link
              key={l.label}
              href={resolveHref(pathname, l.href)}
              className={`hover:text-brass transition-colors ${
                pathname === "/events" && l.href === "/events"
                  ? "text-brass"
                  : ""
              }`}
              data-cursor={l.label}
            >
              {l.label}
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
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-ink text-cream p-6 flex flex-col gap-4 border-t border-cream/10">
          {links.map((l) => (
            <Link
              key={l.label}
              href={resolveHref(pathname, l.href)}
              className={`text-sm uppercase tracking-widest py-2 ${
                pathname === "/events" && l.href === "/events"
                  ? "text-brass"
                  : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
