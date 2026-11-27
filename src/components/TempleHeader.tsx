import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { NavigateOptions } from '../App';
import {
  ABOUT_SECTIONS,
  FESTIVALS_CALENDAR,
  MEDIA_ITEMS,
  PAGE_LABELS,
  PHILOSOPHY_TOPICS,
  SEVA_AREAS,
  TEMPLE_INFO,
  VISIT_FAQS,
  type PageId,
} from '../data/templeData';

interface TempleHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenContactModal: () => void;
}

const NAV_PAGES: PageId[] = [
  'home',
  'about',
  'visit',
  'sunday',
  'philosophy',
  'media',
  'donate',
];

export function TempleHeader({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenContactModal,
}: TempleHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!searchOpen && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, mobileOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: {
      id: string;
      title: string;
      meta: string;
      page: PageId;
      options?: NavigateOptions;
    }[] = [];

    NAV_PAGES.forEach((p) => {
      const label = PAGE_LABELS[p];
      if (label.toLowerCase().includes(q)) {
        hits.push({
          id: `page-${p}`,
          title: label,
          meta: 'Page',
          page: p,
        });
      }
    });

    PHILOSOPHY_TOPICS.forEach((topic) => {
      if (
        topic.question.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.verseRef.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `phil-${topic.id}`,
          title: topic.question,
          meta: `${PAGE_LABELS.philosophy} · ${topic.verseRef}`,
          page: 'philosophy',
          options: { topicId: topic.id },
        });
      }
    });

    FESTIVALS_CALENDAR.forEach((fest) => {
      if (
        fest.name.toLowerCase().includes(q) ||
        fest.description.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `fest-${fest.id}`,
          title: fest.name,
          meta: PAGE_LABELS.sunday,
          page: 'sunday',
        });
      }
    });

    VISIT_FAQS.forEach((faq, idx) => {
      if (
        faq.q.toLowerCase().includes(q) ||
        faq.a.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `faq-${idx}`,
          title: faq.q,
          meta: PAGE_LABELS.visit,
          page: 'visit',
        });
      }
    });

    ABOUT_SECTIONS.forEach((sec) => {
      if (
        sec.title.toLowerCase().includes(q) ||
        sec.paragraphs.some((p) => p.toLowerCase().includes(q))
      ) {
        hits.push({
          id: `about-${sec.id}`,
          title: sec.title,
          meta: PAGE_LABELS.about,
          page: 'about',
        });
      }
    });

    SEVA_AREAS.forEach((seva) => {
      if (
        seva.title.toLowerCase().includes(q) ||
        seva.description.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `seva-${seva.id}`,
          title: seva.title,
          meta: PAGE_LABELS.donate,
          page: 'donate',
        });
      }
    });

    MEDIA_ITEMS.forEach((item) => {
      if (
        item.title.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `media-${item.id}`,
          title: item.title,
          meta: PAGE_LABELS.media,
          page: 'media',
          options: { mediaId: item.id },
        });
      }
    });

    return hits.slice(0, 8);
  }, [searchQuery]);

  const handleSelectPage = (page: PageId, options?: NavigateOptions) => {
    onNavigate(page, options);
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] bg-[var(--bg-canvas)]/92 backdrop-blur-md border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Official ISKCON Kankavli Logo + Editorial Serif Title */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-saffron)] rounded-md"
        >
          <span className="w-10 h-10 rounded-full bg-white p-0.5 border border-[var(--accent-gold)]/55 shadow-xs overflow-hidden shrink-0 flex items-center justify-center">
            <img
              src={TEMPLE_INFO.logoImage}
              alt="ISKCON Kankavli lotus and peacock feather emblem"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            {TEMPLE_INFO.name}
          </span>
        </button>

        {/* Center: Editorial Navigation Links */}
        <nav
          aria-label="Primary Temple Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_PAGES.map((page) => {
            const isActive = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handleSelectPage(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent-saffron)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {PAGE_LABELS[page]}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[var(--accent-saffron)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search + Modern Tactile Light/Dark Switch + Contact CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search website"
            aria-expanded={searchOpen}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-[var(--bg-elevated)]/80 hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Modern Tactile Light / Dark Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to Light mode' : 'Switch to Dark mode'}
            className="relative inline-flex items-center h-9 px-1.5 gap-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60 transition-colors cursor-pointer shrink-0"
          >
            <span
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 ${
                !isDark
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-saffron)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span
              className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 ${
                isDark
                  ? 'bg-[var(--bg-surface)] text-[var(--accent-gold)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="hidden md:inline pr-1.5 text-xs font-medium text-[var(--text-primary)]">
              {isDark ? 'Dark' : 'Light'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenContactModal}
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar Overlay */}
      {searchOpen && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-6 py-3 shadow-sm">
          <div className="max-w-3xl mx-auto relative">
            <Search
              className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search darshan timings, Krishna, Dharma, Janmashtami, Srila Prabhupada, or Bandhkarwadi..."
              className="w-full h-10 pl-10 pr-10 text-sm bg-[var(--bg-canvas)] border border-[var(--border-subtle)] rounded-full text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-saffron)]"
            />
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery('');
              }}
              aria-label="Close search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            {searchQuery.trim().length > 0 && (
              <div className="mt-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y divide-[var(--border-subtle)]">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-sm text-[var(--text-secondary)]">
                    No matching topics found.
                  </p>
                ) : (
                  searchResults.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => handleSelectPage(hit.page, hit.options)}
                      className="w-full text-left px-4 py-3 hover:bg-[var(--bg-elevated)] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {hit.title}
                      </span>
                      <span className="text-xs font-medium text-[var(--accent-saffron)] shrink-0">
                        {hit.meta}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-4 space-y-1 shadow-md">
          {NAV_PAGES.map((page) => {
            const isActive = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handleSelectPage(page)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--bg-elevated)] text-[var(--accent-saffron)]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/60'
                }`}
              >
                {PAGE_LABELS[page]}
              </button>
            );
          })}
          <div className="pt-2 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContactModal();
              }}
              className="w-full h-10 rounded-full bg-[var(--accent-saffron)] text-white text-sm font-medium cursor-pointer"
            >
              Contact &amp; Visit Planner
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
