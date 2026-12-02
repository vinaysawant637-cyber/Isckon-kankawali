import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { NavigateOptions } from '../App';
import {
  ABOUT_SECTIONS,
  FESTIVALS_CALENDAR,
  MEDIA_ITEMS,
  PAGE_LABELS,
  PHILOSOPHY_TOPICS,
  SEVA_AREAS,
  t,
  TEMPLE_INFO,
  UI_COPY,
  VISIT_FAQS,
  type Language,
  type PageId,
} from '../data/templeData';

interface TempleHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  lang: Language;
  onToggleLang: () => void;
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
  lang,
  onToggleLang,
  onOpenContactModal,
}: TempleHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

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
      const en = PAGE_LABELS[p].en.toLowerCase();
      const mr = PAGE_LABELS[p].mr.toLowerCase();
      if (en.includes(q) || mr.includes(q)) {
        hits.push({
          id: `page-${p}`,
          title: t(PAGE_LABELS[p], lang),
          meta: lang === 'mr' ? 'पृष्ठ' : 'Page',
          page: p,
        });
      }
    });

    PHILOSOPHY_TOPICS.forEach((topic) => {
      if (
        topic.question.en.toLowerCase().includes(q) ||
        topic.question.mr.toLowerCase().includes(q) ||
        topic.summary.en.toLowerCase().includes(q) ||
        topic.summary.mr.toLowerCase().includes(q) ||
        topic.verseRef.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `phil-${topic.id}`,
          title: t(topic.question, lang),
          meta: `${t(PAGE_LABELS.philosophy, lang)} · ${topic.verseRef}`,
          page: 'philosophy',
          options: { topicId: topic.id },
        });
      }
    });

    FESTIVALS_CALENDAR.forEach((fest) => {
      if (
        fest.name.en.toLowerCase().includes(q) ||
        fest.name.mr.toLowerCase().includes(q) ||
        fest.description.en.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `fest-${fest.id}`,
          title: t(fest.name, lang),
          meta: t(PAGE_LABELS.sunday, lang),
          page: 'sunday',
        });
      }
    });

    VISIT_FAQS.forEach((faq, idx) => {
      if (
        faq.q.en.toLowerCase().includes(q) ||
        faq.q.mr.toLowerCase().includes(q) ||
        faq.a.en.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `faq-${idx}`,
          title: t(faq.q, lang),
          meta: t(PAGE_LABELS.visit, lang),
          page: 'visit',
        });
      }
    });

    ABOUT_SECTIONS.forEach((sec) => {
      if (
        sec.title.en.toLowerCase().includes(q) ||
        sec.title.mr.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `about-${sec.id}`,
          title: t(sec.title, lang),
          meta: t(PAGE_LABELS.about, lang),
          page: 'about',
        });
      }
    });

    SEVA_AREAS.forEach((seva) => {
      if (
        seva.title.en.toLowerCase().includes(q) ||
        seva.title.mr.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `seva-${seva.id}`,
          title: t(seva.title, lang),
          meta: t(PAGE_LABELS.donate, lang),
          page: 'donate',
        });
      }
    });

    MEDIA_ITEMS.forEach((item) => {
      if (
        item.title.en.toLowerCase().includes(q) ||
        item.title.mr.toLowerCase().includes(q) ||
        item.categoryLabel.en.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `media-${item.id}`,
          title: t(item.title, lang),
          meta: t(PAGE_LABELS.media, lang),
          page: 'media',
          options: { mediaId: item.id },
        });
      }
    });

    return hits.slice(0, 8);
  }, [searchQuery, lang]);

  const handleSelectPage = (page: PageId, options?: NavigateOptions) => {
    onNavigate(page, options);
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 h-[60px] md:h-[72px] bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Official ISKCON Kankavli Logo + Editorial Serif Title */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="min-h-[44px] min-w-0 flex items-center gap-2 sm:gap-3 whitespace-nowrap cursor-pointer rounded-md pr-1"
        >
          <span className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-[#FFFDF9] p-1 border border-[var(--accent-gold)]/55 dark:border-[#D4AF37]/70 shadow-xs dark:shadow-[0_0_16px_-4px_rgba(212,175,55,0.28)] overflow-hidden shrink-0 flex items-center justify-center">
            <img
              src={TEMPLE_INFO.logoImage}
              alt={t(TEMPLE_INFO.name, lang)}
              width={TEMPLE_INFO.logoWidth}
              height={TEMPLE_INFO.logoHeight}
              decoding="sync"
              fetchPriority="high"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-serif text-[18px] sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] truncate">
            {t(TEMPLE_INFO.name, lang)}
          </span>
        </button>

        {/* Center: Editorial Navigation Links */}
        <nav
          aria-label={t(UI_COPY.navAriaLabel, lang)}
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {NAV_PAGES.map((page) => {
            const isActive = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => handleSelectPage(page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] px-1 inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent-saffron-text)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t(PAGE_LABELS[page], lang)}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-1.5 h-0.5 rounded-full bg-[var(--accent-saffron-text)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Switch + Search (sm+) + Light/Dark Switch + Contact CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'en' ? 'Switch language to Marathi' : 'भाषा इंग्रजीमध्ये बदला'
            }
            className="min-w-[44px] min-h-[44px] px-2.5 sm:px-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-primary)] transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center whitespace-nowrap"
          >
            {lang === 'en' ? 'मराठी' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={lang === 'mr' ? 'वेबसाइटवर शोधा' : 'Search website'}
            aria-expanded={searchOpen}
            className="hidden sm:inline-flex w-11 h-11 items-center justify-center rounded-full bg-[var(--bg-elevated)]/80 hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={isDark}
            aria-label={
              isDark
                ? lang === 'mr'
                  ? 'प्रकाश मोड सुरू करा'
                  : 'Switch to Light mode'
                : lang === 'mr'
                ? 'गडद मोड सुरू करा'
                : 'Switch to Dark mode'
            }
            className="min-w-[44px] min-h-[44px] px-2 md:px-2.5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            {isDark ? (
              <Moon
                className="w-4 h-4 text-[var(--accent-gold-text)]"
                aria-hidden="true"
              />
            ) : (
              <Sun
                className="w-4 h-4 text-[var(--accent-saffron-text)]"
                aria-hidden="true"
              />
            )}
            <span className="hidden xl:inline text-xs font-semibold text-[var(--text-primary)]">
              {isDark
                ? lang === 'mr'
                  ? 'गडद'
                  : 'Dark'
                : lang === 'mr'
                ? 'प्रकाश'
                : 'Light'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenContactModal}
            className="hidden md:inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'mr' ? 'संपर्क' : 'Contact'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'mr'
                  ? 'मेनू बंद करा'
                  : 'Close navigation menu'
                : lang === 'mr'
                ? 'मेनू उघडा'
                : 'Open navigation menu'
            }
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer shrink-0 active:scale-95 transition-transform"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar Overlay (sm+) */}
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
              aria-label={lang === 'mr' ? 'विषय शोधा' : 'Search temple topics'}
              placeholder={
                lang === 'mr'
                  ? 'दर्शन वेळा, श्रीकृष्ण, धर्म, जन्माष्टमी किंवा बांधकरवाडी शोधा...'
                  : 'Search darshan timings, Krishna, Dharma, Janmashtami, or Bandhkarwadi...'
              }
              className="w-full min-h-[44px] pl-10 pr-12 text-sm bg-[var(--bg-canvas)] border border-[var(--border-subtle)] rounded-full text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            />
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery('');
              }}
              aria-label={lang === 'mr' ? 'शोध बंद करा' : 'Close search'}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {searchQuery.trim().length > 0 && (
              <div className="mt-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y divide-[var(--border-subtle)]">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-sm text-[var(--text-secondary)]">
                    {lang === 'mr'
                      ? 'जुळणारे विषय आढळले नाहीत.'
                      : 'No matching topics found.'}
                  </p>
                ) : (
                  searchResults.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => handleSelectPage(hit.page, hit.options)}
                      className="w-full min-h-[44px] text-left px-4 py-3 hover:bg-[var(--bg-elevated)] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {hit.title}
                      </span>
                      <span className="text-xs font-semibold text-[var(--accent-saffron-text)] shrink-0">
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

      {/* Mobile Navigation Drawer with Dimmed Backdrop */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-[60px] md:top-[72px] bottom-0 z-30 bg-black/45 backdrop-blur-xs"
          />

          <nav
            aria-label={t(UI_COPY.navAriaLabel, lang)}
            className="lg:hidden fixed inset-x-0 top-[60px] md:top-[72px] z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 pt-3.5 pb-24 md:pb-6 space-y-2 shadow-2xl max-h-[calc(100dvh-60px)] md:max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain rounded-b-2xl"
          >
            <div className="relative sm:hidden pb-2">
              <Search
                className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-3.5"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={lang === 'mr' ? 'विषय शोधा' : 'Search temple topics'}
                placeholder={
                  lang === 'mr'
                    ? 'दर्शन, गीता, कार्यक्रम शोधा...'
                    : 'Search darshan, Gita, events...'
                }
                className="w-full min-h-[44px] pl-10 pr-4 text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
              />
              {searchQuery.trim().length > 0 && (
                <div className="mt-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden divide-y divide-[var(--border-subtle)]">
                  {searchResults.length === 0 ? (
                    <p className="p-3 text-sm text-[var(--text-secondary)]">
                      {lang === 'mr'
                        ? 'जुळणारे विषय आढळले नाहीत.'
                        : 'No matching topics found.'}
                    </p>
                  ) : (
                    searchResults.map((hit) => (
                      <button
                        key={hit.id}
                        type="button"
                        onClick={() => handleSelectPage(hit.page, hit.options)}
                        className="w-full min-h-[44px] text-left px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {hit.title}
                        </span>
                        <span className="text-xs font-semibold text-[var(--accent-saffron-text)] shrink-0">
                          {hit.meta}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="space-y-1">
              {NAV_PAGES.map((page, index) => {
                const isActive = activePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handleSelectPage(page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full min-h-[48px] text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] ${
                      isActive
                        ? 'bg-[var(--bg-elevated)] border border-[var(--accent-saffron)]/40 text-[var(--accent-saffron-text)] font-semibold'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/60 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums text-xs font-semibold text-[var(--accent-gold-text)] w-5">
                        0{index + 1}
                      </span>
                      <span>{t(PAGE_LABELS[page], lang)}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[var(--accent-saffron-text)] shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5 md:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContactModal();
                }}
                className="w-full min-h-[48px] rounded-xl bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-sm font-semibold cursor-pointer active:scale-[0.99] transition-transform"
              >
                {lang === 'mr'
                  ? 'संपर्क आणि भेट नियोजक'
                  : 'Contact & Visit Planner'}
              </button>
              <p className="text-center text-[11px] text-[var(--text-secondary)]">
                {lang === 'mr'
                  ? `सकाळ ${TEMPLE_INFO.morningHours.mr} · सायंकाळ ${TEMPLE_INFO.eveningHours.mr}`
                  : `Morning ${TEMPLE_INFO.morningHours.en} · Evening ${TEMPLE_INFO.eveningHours.en}`}
              </p>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
