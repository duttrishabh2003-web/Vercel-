"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { label: "Home", href: "#hero" },
  { label: "The Place", href: "#place" },
  { label: "Story", href: "#story" },
  { label: "Community", href: "#community" },
  { label: "Events", href: "/events.html" },
  { label: "Archive", href: "#archive" },
  { label: "Venue", href: "#venue" },
  { label: "People", href: "#people" },
  { label: "Contact", href: "#contact" },
  { label: "Login", href: "/login.html" },
];

function normalizePath(p: string) {
  return p.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
}

function resolveHref(pathname: string, href: string) {
  if (href.startsWith("/")) return href;
  if (normalizePath(pathname) === "/") return href;
  return `/${href}`;
}

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer id="visit" className="bg-ink text-cream py-24 md:py-32 px-6 md:px-12 lg:px-20 border-t border-cream/10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <p className="text-brass text-[10px] uppercase tracking-[0.3em] mb-6">COMMUNITY. CULTURE. CONTINUITY.</p>
          <p className="text-[15vw] leading-none font-serif text-cream/10 select-none">47</p>
          <h2 className="font-serif text-4xl md:text-7xl leading-[0.9] mt-[-1.5rem]">
            SUBARNABANIK<br />
            SAMAJ<br />
            OF CALCUTTA
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 border-t border-cream/10 pt-12 text-sm">
          <div>
            <p className="text-cream/50 uppercase tracking-widest text-[10px] mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {nav.map((n) => (
                <Link
                  key={n.label}
                  href={resolveHref(pathname, n.href)}
                  className="text-cream/80 hover:text-brass transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-cream/50 uppercase tracking-widest text-[10px] mb-4">Contribute</p>
            <p className="text-cream/70 leading-relaxed mb-4">
              Help preserve the archive by sharing photographs, documents and stories.
            </p>
            <Link
              href={resolveHref(pathname, "#contact")}
              className="text-brass hover:text-cream transition-colors"
            >
              CONTRIBUTE TO THE ARCHIVE →
            </Link>
          </div>
          <div>
            <p className="text-cream/50 uppercase tracking-widest text-[10px] mb-4">Contact</p>
            <address className="not-italic text-cream/70 leading-relaxed">
              47 Ganesh Chandra Avenue<br />
              Chandni Chowk, Bowbazar<br />
              Kolkata, West Bengal 700013<br />
              India
            </address>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/40">
          <p>© 2026 Subarnabanik Samaj of Calcutta</p>
          <p>We got this information from public sources. Things that need to be confirmed should be checked directly with the Samaj.</p>
        </div>

        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="font-serif text-2xl md:text-3xl text-cream/80 leading-snug">
            Subarnabanik Samaj is not a building.<br />
            It is a community, a memory, and a living piece of Kolkata.
          </p>
        </div>
      </div>
    </footer>
  );
}
