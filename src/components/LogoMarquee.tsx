import { MARQUEE_DISCIPLINES } from '../data/content';

export function LogoMarquee() {
  const repeated = [...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES];

  return (
    <section
      aria-label="Core engineering disciplines"
      className="marquee-wrapper overflow-hidden border-y border-[var(--border)] py-7"
    >
      <div className="animate-marquee flex items-center gap-14 md:gap-20">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-display shrink-0 text-sm font-semibold tracking-[0.14em] text-[var(--foreground)]/55 uppercase transition-colors duration-300 hover:text-[var(--primary)] md:text-base"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
