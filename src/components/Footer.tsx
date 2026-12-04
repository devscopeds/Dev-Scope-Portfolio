import { CONTACT } from '../data/content';
import { DevScopeLogo } from './DevScopeLogo';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-6 py-10 text-xs tracking-[0.14em] text-[var(--muted-foreground)] uppercase md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-4">
          <DevScopeLogo iconClassName="h-5 w-auto" />
          <span className="text-[var(--muted-foreground)]">· {CONTACT.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 md:gap-8">
          <a
            href={`mailto:${CONTACT.email}`}
            className="lowercase transition-colors hover:text-[var(--primary)]"
          >
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--primary)]"
          >
            WhatsApp: {CONTACT.whatsappDisplay}
          </a>
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--foreground)]"
          >
            LinkedIn
          </a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
