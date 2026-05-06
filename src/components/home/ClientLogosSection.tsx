'use client';

// ───────────────────────────────────────────────────────────
// Client Logos Data
// ───────────────────────────────────────────────────────────
export const CLIENT_LOGOS = [
  'Ordre des Avocats',
  'CCI Paris Île-de-France',
  'CNCC',
  'Deloitte Legal',
  'EY Advisory',
  'KPMG France',
];

// Duplicate items for seamless infinite loop
const DUPLICATED_ITEMS = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

// ───────────────────────────────────────────────────────────
// Single logo badge
// ───────────────────────────────────────────────────────────
function LogoBadge({ name }: { name: string }) {
  return (
    <div className="flex flex-shrink-0 items-center gap-3 px-5">
      <span className="whitespace-nowrap rounded-md border border-gold/10 bg-gold/5 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.12em] text-gold/50 transition-colors duration-300 hover:text-gold/80 hover:border-gold/25 dark:border-gold-light/10 dark:bg-gold-light/5 dark:text-gold-light/50 dark:hover:text-gold-light/80 dark:hover:border-gold-light/20">
        {name}
      </span>
      <span
        className="h-8 w-px flex-shrink-0 bg-gold/15"
        aria-hidden="true"
      />
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// ClientLogosSection
// ───────────────────────────────────────────────────────────
export default function ClientLogosSection() {
  return (
    <section
      id="partenaires"
      className="bg-charcoal noise-dark relative overflow-hidden py-16 sm:py-20"
    >
      <div className="relative z-10">
        {/* Section label */}
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold/70 sm:mb-10">
          Ils nous font confiance
        </p>

        {/* Gold horizontal divider */}
        <div className="mx-auto mb-8 h-px w-16 bg-gold/30 sm:mb-10" />

        {/* Scrolling logos row */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-charcoal to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-charcoal to-transparent" />

          <div className="scroll-logos-infinite flex w-max items-center">
            {DUPLICATED_ITEMS.map((name, idx) => (
              <LogoBadge key={`${name}-${idx}`} name={name} />
            ))}
          </div>
        </div>

        {/* Bottom subtle note */}
        <p className="mt-8 text-center text-xs text-white/20 sm:mt-10">
          Partenaires institutionnels et certifications — Liste non exhaustive
        </p>
      </div>
    </section>
  );
}
