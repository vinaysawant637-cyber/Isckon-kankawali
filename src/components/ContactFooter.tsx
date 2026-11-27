import { Clock, MapPin, Phone } from 'lucide-react';
import { PAGE_LABELS, TEMPLE_INFO, type PageId } from '../data/templeData';

interface ContactFooterProps {
  onNavigate: (page: PageId) => void;
  onOpenContactModal: () => void;
}

const FOOTER_PAGES: PageId[] = [
  'home',
  'about',
  'visit',
  'sunday',
  'philosophy',
  'media',
  'donate',
];

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-white p-0.5 border border-[var(--accent-gold)]/55 shadow-xs overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={TEMPLE_INFO.logoImage}
                  alt="ISKCON Kankavli emblem"
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                {TEMPLE_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
              {TEMPLE_INFO.fullTitle} — A welcoming sanctuary for darshan,
              mantra meditation, Bhagavad Gita study, and pure vegetarian
              hospitality.
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Founder-Acharya: {TEMPLE_INFO.founder}
            </p>
          </div>

          {/* Address, Phone & Hours */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Bandhkarwadi Center
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <MapPin
                className="w-4 h-4 text-[var(--accent-saffron)] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <p className="text-[var(--text-primary)] font-medium">
                  {TEMPLE_INFO.addressLine1}
                </p>
                <p>
                  {TEMPLE_INFO.addressLine2}, {TEMPLE_INFO.statePin}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-sm">
              <Phone
                className="w-4 h-4 text-[var(--accent-blue)] shrink-0"
                aria-hidden="true"
              />
              <a
                href={TEMPLE_INFO.phoneHref}
                className="text-[var(--text-primary)] font-medium hover:text-[var(--accent-saffron)] transition-colors tabular-nums"
              >
                {TEMPLE_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
              <Clock
                className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div className="space-y-0.5 tabular-nums text-xs sm:text-sm">
                <p>Morning: {TEMPLE_INFO.morningHours}</p>
                <p>Evening: {TEMPLE_INFO.eveningHours}</p>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Explore Pages
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {FOOTER_PAGES.map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-saffron)] transition-colors cursor-pointer"
                  >
                    {PAGE_LABELS[page]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <p>
            {TEMPLE_INFO.name} · {TEMPLE_INFO.addressLine1}, Kankavli
          </p>
          <p className="font-devanagari text-sm text-[var(--accent-saffron)]">
            हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे
          </p>
        </div>
      </div>
    </footer>
  );
}
