import { motion } from 'motion/react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pt-24 pb-12 md:px-10 md:pt-28 md:pb-14"
    >
      {/* Top editorial label */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="mx-auto w-full max-w-[1280px] text-center"
      >
        <p className="editorial-label">DEVSCOPE · FOCUSED ON WHAT MATTERS.</p>
      </motion.div>

      {/* Desktop & Tablet: Enormous Name + Portrait Overlap */}
      <div className="relative my-auto hidden w-full flex-col items-center justify-center py-6 md:flex">
        <div className="relative w-full">
          {/* First line behind shoulders */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: EASE_OUT }}
              className="hero-name relative z-0 text-center text-[var(--foreground)] select-none"
            >
              AMAN
            </motion.h1>
          </div>

          {/* Cut-out portrait centered with soft bottom fade */}
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }}
            className="pointer-events-none relative z-10 mx-auto -mt-[8vw] flex justify-center lg:-mt-[10vw]"
          >
            <img
              src="/images/aman-hero.png"
              alt="Aman Yadav — DevScope"
              className="h-[44vh] w-[36vh] object-cover object-top [mask-image:linear-gradient(to_bottom,black_55%,transparent_96%)] [-webkit-mask-image:linear-gradient(to_bottom,black_55%,transparent_96%)] md:h-[48vh] md:w-[38vh] lg:h-[52vh] lg:w-[42vh]"
            />
          </motion.div>

          {/* Second line in front of chest */}
          <div className="relative z-20 -mt-[12vw] overflow-hidden pb-2 lg:-mt-[14vw]">
            <motion.div
              initial={{ y: 120 }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.12, ease: EASE_OUT }}
              aria-hidden="true"
              className="hero-name text-center text-[var(--foreground)] mix-blend-normal select-none"
            >
              YADAV
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile (<768px): Stacked two-line name at 56px with portrait below */}
      <div className="my-auto flex flex-col items-center justify-center py-6 md:hidden">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: EASE_OUT }}
            className="font-display text-center text-[56px] leading-[0.86] font-extrabold tracking-[-0.04em] text-[var(--foreground)] uppercase"
          >
            AMAN
            <br />
            YADAV
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }}
          className="mt-6 flex justify-center"
        >
          <img
            src="/images/aman-hero.png"
            alt="Aman Yadav — DevScope"
            className="h-[44vh] w-[36vh] object-cover object-top [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
          />
        </motion.div>
      </div>

      {/* Bottom positioning statement */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE_OUT }}
        className="relative z-30 mx-auto mt-8 w-full max-w-[1280px] pt-2 text-center"
      >
        <p className="mx-auto max-w-3xl text-[15px] leading-[1.6] font-light text-[var(--foreground)]/85 md:text-[18px]">
          Digital Product Designer · Full-Stack Developer · AI Developer · Agentic Systems Builder
          · Business Automation Engineer · SEO &amp; Performance Specialist.
        </p>
      </motion.div>
    </section>
  );
}
