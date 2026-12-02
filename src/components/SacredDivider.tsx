export function SacredOrnament({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/45 to-[var(--border-subtle)]" />
      <svg viewBox="0 0 48 20" fill="none" className="w-11 h-5 shrink-0">
        <path
          d="M24 2.5C25.5 6 26.3 9 26.3 11.8C26.3 14.2 25.2 16 24 17.2C22.8 16 21.7 14.2 21.7 11.8C21.7 9 22.5 6 24 2.5Z"
          stroke="var(--accent-gold)"
          strokeWidth="1.25"
          fill="var(--accent-saffron)"
          fillOpacity="0.14"
        />
        <path
          d="M21.2 16.2C17.8 15.8 15 13.7 13.8 10.6C16.8 11 19.4 12.6 21 15"
          stroke="var(--accent-gold)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M26.8 16.2C30.2 15.8 33 13.7 34.2 10.6C31.2 11 28.6 12.6 27 15"
          stroke="var(--accent-gold)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--accent-gold)]/45 to-[var(--border-subtle)]" />
    </div>
  );
}
