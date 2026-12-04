import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/content';

export function Booking() {
  return (
    <section
      id="contact"
      data-cursor-theme="dark"
      className="bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="text-[11px] font-medium tracking-[0.24em] text-[var(--primary-foreground)]/75 uppercase">
            LET&apos;S BUILD SOMETHING
          </p>
          <h2 className="section-h2 mt-4 text-[var(--primary-foreground)]">
            Your Business Has Potential. Let&apos;s Build the Technology to Unlock It.
          </h2>

          <p className="mt-8 max-w-2xl text-[17px] leading-[1.7] font-normal text-[var(--primary-foreground)]/90 md:text-[18px]">
            Whether you need a website, custom software, AI integration, or business automation,
            let&apos;s turn your requirements into a practical digital solution.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${CONTACT.email}?subject=Project%20Enquiry%20%E2%80%94%20DevScope`}
              data-cursor-theme="coral"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--primary-foreground)] px-7 py-4 text-sm font-medium tracking-wide text-[var(--foreground)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--primary-foreground)]/35 px-6 py-4 text-sm font-medium text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-[var(--primary-foreground)]/10"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp · {CONTACT.whatsappDisplay}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
