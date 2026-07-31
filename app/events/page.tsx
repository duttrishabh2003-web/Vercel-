import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Users, Building2, ArrowRight, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { events } from "@/data/events";

const uses = [
  "Cultural programmes",
  "Community events",
  "Family gatherings",
  "Weddings & receptions",
  "Engagements & anniversaries",
  "Naming ceremonies",
  "Birthday functions",
  "Annual functions",
];

export const metadata = {
  title: "Events & More - Subarnabanik Samaj of Calcutta",
  description:
    "Confirmed events, venue information and more at Subarnabanik Samaj of Calcutta.",
};

export default function EventsPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="bg-cream">
        <section className="relative min-h-[70vh] flex items-end bg-ink text-cream px-6 md:px-12 lg:px-20 pt-32 pb-16 overflow-hidden">
          <Image
            src="/images/sign.png"
            alt="Subarnabanik Samaj of Calcutta building facade"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
          <div className="relative z-10 max-w-4xl">
            <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">
              EVENTS & MORE
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
              WHERE THE COMMUNITY
              <br />
              COMES TOGETHER.
            </h1>
            <p className="text-cream/80 max-w-xl leading-relaxed">
              Confirmed gatherings, bridge tournaments, venue details and ways
              to connect at Subarnabanik Samaj of Calcutta.
            </p>
          </div>
        </section>

        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ivory">
          <div className="mb-16">
            <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">
              CONFIRMED EVENTS
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-ink">
              UPCOMING GATHERINGS.
            </h2>
          </div>

          <div className="space-y-1">
            {events.map((ev, i) => (
              <div
                key={ev.title}
                className="group border-t border-ink/10 py-8 md:py-12 grid md:grid-cols-12 gap-6 items-start transition-colors hover:bg-paper"
              >
                <div className="md:col-span-1 text-brass font-mono">0{i + 1}</div>
                <div className="md:col-span-3">
                  <p className="text-xs uppercase tracking-widest text-ink/50 mb-1">
                    Date
                  </p>
                  <p className="font-serif text-xl text-ink flex items-center gap-2">
                    <Calendar size={16} className="text-brass" />
                    {ev.date}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-serif text-2xl md:text-3xl text-ink mb-2">
                    {ev.title}
                  </h3>
                  <div className="max-h-0 overflow-hidden group-hover:max-h-96 transition-all duration-500">
                    <p className="pt-2 text-ink/70 text-sm leading-relaxed">
                      {ev.purpose}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-3 md:text-right text-left">
                  <p className="text-xs uppercase tracking-widest text-ink/50">
                    Organiser
                  </p>
                  <p className="text-sm text-ink mb-2 flex items-center gap-2 md:justify-end">
                    <Users size={14} className="text-brass" />
                    {ev.organiser}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-ink/50">
                    Venue
                  </p>
                  <p className="text-sm text-ink flex items-center gap-2 md:justify-end">
                    <MapPin size={14} className="text-brass" />
                    {ev.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-ink/50 text-sm italic">
            UPCOMING EVENTS WILL APPEAR HERE AS THEY ARE CONFIRMED.
          </p>
        </section>

        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-heritage text-cream">
        <div className="max-w-5xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">
              EVENT DOWNLOAD
            </p>
            <h2 className="font-serif text-4xl md:text-6xl mb-4">ACC.</h2>
            <p className="text-cream/70 max-w-xl leading-relaxed">
              Download the event file to keep details handy.
            </p>
          </div>
          <a
            href="/downloads/acc.jpg"
            download="acc.jpg"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
          >
            <Download size={14} /> DOWNLOAD NOW
          </a>
        </div>
      </section>

        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-cream">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">
                ABHIJIT CHAKRABORTY
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-ink mb-6">
                Remembered through the bridge community.
              </h2>
              <p className="text-ink/70 leading-relaxed max-w-2xl">
                The Samaj has hosted the Abhijit Chakraborty Memorial Swiss
                Teams event organised in his memory.
              </p>
            </div>

            <div className="p-8 border border-ink/10 bg-ivory rounded-sm">
              <p className="text-maroon text-[10px] uppercase tracking-[0.25em] mb-4">
                COMMUNITY WELLBEING
              </p>
              <p className="text-ink/70 leading-relaxed">
                Other directories list a healthcare place at this address. We
                should check directly to see how it is related to Subarnabanik
                Samaj.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-heritage text-cream">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-cream/10">
              <Image
                src="/images/interior.png"
                alt="Indoor gathering space at Subarnabanik Samaj of Calcutta"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-4 left-4 bg-cream/90 px-3 py-1 text-[10px] uppercase tracking-wider text-ink/70">
                Reference image · Interior
              </div>
            </div>
            <div>
              <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">
                VENUE
              </p>
              <h2 className="font-serif text-4xl md:text-6xl mb-6">
                A SPACE FOR GATHERING.
              </h2>
              <p className="text-cream/70 leading-relaxed mb-8">
                A versatile community space used for cultural, social and family
                occasions.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-10">
                {uses.map((u) => (
                  <div key={u} className="flex items-center gap-2 text-sm text-cream/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-brass" />
                    {u}
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm text-cream/60 border-t border-cream/10 pt-6 mb-10">
                <p>
                  Capacity may accommodate approximately{" "}
                  <span className="text-cream">80–150 guests depending on setup</span>,
                  where appropriately qualified.
                </p>
                <p>
                  Potential facilities may include indoor event space, around two
                  rooms, food options, decoration assistance, DJ and event
                  support. Please reconfirm directly with the Samaj before booking.
                </p>
              </div>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brass text-ink text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-cream transition-colors"
              >
                EVENT ENQUIRY <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ink text-cream">
          <div className="max-w-4xl">
            <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">
              CONTACT
            </p>
            <h2 className="font-serif text-5xl md:text-7xl mb-2">COME TOGETHER.</h2>
            <h3 className="font-serif text-3xl md:text-5xl text-cream/70 mb-12">
              THE DOOR IS OPEN.
            </h3>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="flex items-start gap-3">
                <Building2 className="text-brass shrink-0 mt-1" size={22} />
                <address className="not-italic text-cream/90 leading-relaxed">
                  SUBARNABANIK SAMAJ OF CALCUTTA
                  <br />
                  47 Ganesh Chandra Avenue
                  <br />
                  Chandni Chowk, Bowbazar
                  <br />
                  Kolkata, West Bengal 700013
                  <br />
                  India
                </address>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/#venue"
                  className="block p-6 bg-cream/10 border border-cream/10 rounded-sm hover:bg-cream/20 transition-colors"
                >
                  <p className="text-brass text-[10px] uppercase tracking-widest mb-1">
                    PLAN A VISIT
                  </p>
                  <p className="font-serif text-xl text-cream">View the venue</p>
                </Link>
                <Link
                  href="/#memory"
                  className="block p-6 bg-cream/10 border border-cream/10 rounded-sm hover:bg-cream/20 transition-colors"
                >
                  <p className="text-brass text-[10px] uppercase tracking-widest mb-1">
                    SHARE A MEMORY
                  </p>
                  <p className="font-serif text-xl text-cream">
                    Contribute to the archive
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
