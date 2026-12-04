import { motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { CONTACT, ROLES } from '../data/content';

export function Bio() {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-16">
        {/* Left portrait in soft frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5"
        >
          <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--card)] p-2">
            <img
              src="/images/aman-bio.png"
              alt="Aman Yadav — Founder of DevScope"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right bio copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7"
        >
          <p className="editorial-label">ABOUT DEVSCOPE</p>
          <h2 className="section-h2 mt-4 text-[var(--foreground)]">Aman Yadav.</h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {ROLES.map((role) => (
              <span
                key={role}
                className="border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-[var(--foreground)]/85 uppercase"
              >
                {role}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-6 text-[17px] leading-[1.7] font-light text-[var(--foreground)]/85 md:text-[18px]">
            <p>
              DevScope is my personal technology and product engineering practice. I partner with
              businesses, founders, and teams to design clean digital products, build full-stack
              applications, and deploy AI and automation systems that solve real operational
              problems.
            </p>
            <p>
              Every engagement starts with the business outcome—whether that means attracting more
              customers through a fast, SEO-engineered web platform, replacing manual workflows
              with intelligent agents, or building custom software tailored to your operations.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[var(--border)] pt-6 text-sm">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <Mail className="h-4 w-4 text-[var(--primary)]" />
              <span>{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--primary)]" />
              <span>WhatsApp: {CONTACT.whatsappDisplay}</span>
            </a>
            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--primary)]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
