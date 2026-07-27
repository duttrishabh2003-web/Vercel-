"use client";

const roles = [
  "President",
  "Secretary",
  "Treasurer",
  "Executive Committee",
  "Membership",
];

export default function People() {
  return (
    <section id="people" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-ink text-cream">
      <div className="max-w-4xl">
        <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">PEOPLE / LEADERSHIP</p>
        <h2 className="font-serif text-4xl md:text-6xl mb-12">THE PEOPLE BEHIND THE COMMUNITY</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          {roles.map((r) => (
            <div key={r} className="p-6 border border-cream/10 rounded-sm">
              <p className="text-xs uppercase tracking-widest text-cream/50 mb-2">{r}</p>
              <p className="font-serif text-2xl text-cream">TO BE CONFIRMED</p>
            </div>
          ))}
        </div>

        <p className="text-cream/70 leading-relaxed max-w-2xl mb-10">
          Help us make the official community directory. If you have verified information about the committee or membership, please share it with us.
        </p>
        <a href="#contact" className="inline-block px-6 py-3 border border-brass text-brass text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-brass hover:text-ink transition-colors">
          Help us make the official community directory
        </a>
      </div>

      <div className="mt-24 pt-16 border-t border-cream/10">
        <p className="text-brass text-[10px] uppercase tracking-[0.25em] mb-4">COMMUNITY WELLBEING</p>
        <p className="text-cream/70 leading-relaxed max-w-2xl">
          Other directories list a healthcare place at this address. We should check directly to see how it is related to Subarnabanik Samaj.
        </p>
      </div>
    </section>
  );
}
