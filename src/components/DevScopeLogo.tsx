interface DevScopeLogoProps {
  showWordmark?: boolean;
  hideWordmarkOnMobile?: boolean;
  showTagline?: boolean;
  iconClassName?: string;
  className?: string;
}

export function DevScopeLogo({
  showWordmark = true,
  hideWordmarkOnMobile = false,
  showTagline = false,
  iconClassName = 'h-7 w-auto',
  className = '',
}: DevScopeLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/images/devscope-icon-white-transparent.png"
        alt="DevScope"
        className={`object-contain ${iconClassName}`}
      />

      {showWordmark && (
        <div
          className={`flex-col leading-none ${hideWordmarkOnMobile ? 'hidden sm:flex' : 'flex'}`}
        >
          <div className="relative inline-flex items-center">
            <span className="font-display text-lg font-extrabold tracking-tight text-[var(--foreground)] normal-case">
              DevScope
            </span>
            <span
              aria-hidden="true"
              className="ml-0.5 -mt-3 inline-block h-2 w-2 rotate-45 bg-[var(--primary)]"
            />
          </div>
          {showTagline && (
            <span className="mt-1 text-[10px] font-normal tracking-[0.08em] text-[var(--muted-foreground)]">
              Focused on What Matters.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
