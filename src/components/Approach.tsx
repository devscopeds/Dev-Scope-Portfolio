import { useState } from 'react';
import { motion } from 'motion/react';
import { APPROACH_STEPS } from '../data/content';

export function Approach() {
  const [activeStep, setActiveStep] = useState(APPROACH_STEPS[0].step);

  return (
    <section id="approach" className="border-y border-[var(--border)]">
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
        <p className="editorial-label">PROCESS</p>
        <h2 className="section-h2 mt-4 text-[var(--foreground)]">My approach.</h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
          {APPROACH_STEPS.map((item, idx) => {
            const isActive = activeStep === item.step;
            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col justify-between border p-6 text-left transition-colors duration-200 ${
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--card)]'
                    : 'border-[var(--border)] bg-transparent hover:border-[var(--foreground)]/30'
                }`}
              >
                <div>
                  <span className="font-display text-3xl font-extrabold text-[var(--primary)]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-4 text-lg leading-snug font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-[1.6] font-light text-[var(--muted-foreground)]">
                  {item.detail}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
