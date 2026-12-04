import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PILLARS } from '../data/content';

export function WhatIDo() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
        {PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border-t border-[var(--border)] pt-8"
          >
            <div>
              <span className="editorial-label block">{pillar.index}</span>
              <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs font-medium tracking-wide text-[var(--primary)]/90">
                {pillar.roles}
              </p>
              <p className="mt-4 text-[17px] leading-[1.7] font-light text-[var(--muted-foreground)]">
                {pillar.description}
              </p>
            </div>

            <a
              href={pillar.href}
              className="group mt-8 inline-flex w-fit items-center gap-2 text-xs font-medium tracking-[0.18em] text-[var(--foreground)] uppercase transition-colors hover:text-[var(--primary)]"
            >
              <span>{pillar.linkLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
