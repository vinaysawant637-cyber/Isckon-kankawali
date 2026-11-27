export function LotusEmblem({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke="var(--accent-gold)"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M20 7.5C21.8 11.4 22.8 14.8 22.8 18.2C22.8 21.4 21.4 24 20 25.5C18.6 24 17.2 21.4 17.2 18.2C17.2 14.8 18.2 11.4 20 7.5Z"
        stroke="var(--accent-saffron)"
        strokeWidth="1.5"
        fill="var(--accent-saffron)"
        fillOpacity="0.14"
      />
      <path
        d="M16.8 24C13.6 23.3 10.8 20.8 9.8 17.3C12.9 17.6 15.6 19.4 17.2 22.1"
        stroke="var(--accent-gold)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.2 24C26.4 23.3 29.2 20.8 30.2 17.3C27.1 17.6 24.4 19.4 22.8 22.1"
        stroke="var(--accent-gold)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 27.4C16.2 29 18.2 30 20 30.7C21.8 30 23.8 29 25.5 27.4"
        stroke="var(--accent-blue)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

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
