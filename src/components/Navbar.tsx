import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../data/content';
import { DevScopeLogo } from './DevScopeLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-40 h-[72px] bg-[var(--background)]/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 md:px-10">
          <a
            href="#top"
            aria-label="DevScope Home"
            className="text-[var(--foreground)] transition-opacity hover:opacity-85"
          >
            <DevScopeLogo iconClassName="h-6 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--foreground)]/80 transition-colors duration-200 hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              data-cursor-theme="dark"
              className="rounded-full bg-[var(--primary)] px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--primary-foreground)] transition-transform duration-200 hover:scale-105"
            >
              Start a Conversation
            </a>
          </nav>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="#contact"
              className="rounded-full bg-[var(--primary)] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--primary-foreground)]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[var(--foreground)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Black Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--background)] px-6 py-6 md:hidden"
          >
            <div className="flex h-[60px] items-center justify-between">
              <DevScopeLogo showTagline iconClassName="h-6 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center text-[var(--foreground)]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  className="font-display text-3xl font-semibold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-sm">
              <a href={`mailto:${CONTACT.email}`} className="text-[var(--primary)]">
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--muted-foreground)]"
              >
                WhatsApp: {CONTACT.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
