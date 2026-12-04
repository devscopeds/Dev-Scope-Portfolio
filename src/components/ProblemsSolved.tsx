import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROBLEMS_SOLVED } from '../data/content';

export function ProblemsSolved() {
  return (
    <section id="solutions" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <p className="editorial-label">CONVERSION &amp; VALUE</p>
      <h2 className="section-h2 mt-4 text-[var(--foreground)]">Business problems I solve.</h2>

      <div className="mt-12 border-t border-[var(--border)]">
        {PROBLEMS_SOLVED.map((item, idx) => (
          <motion.a
            key={item.index}
            href="#contact"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col justify-between gap-4 border-b border-[var(--border)] py-8 transition-colors duration-300 md:flex-row md:items-center md:py-10"
          >
            <div className="transition-transform duration-300 ease-out group-hover:translate-x-[6px]">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--primary)] md:text-3xl">
                {item.problem}
              </h3>
              <p className="mt-2 max-w-2xl text-[16px] leading-[1.6] font-light text-[var(--muted-foreground)] md:text-[18px]">
                {item.solution}
              </p>
            </div>

            <div className="flex items-center justify-between gap-8 md:justify-end">
              <span className="text-xs font-medium tracking-[0.18em] text-[var(--foreground)]/70 uppercase">
                {item.focus}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[var(--primary)] transition-transform duration-300 ease-out group-hover:translate-x-[10px]" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
