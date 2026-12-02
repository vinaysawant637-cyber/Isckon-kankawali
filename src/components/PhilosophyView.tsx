import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  ListFilter,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GITA_VERSES,
  KONKAN_VERSE,
  MEDIA_ITEMS,
  PHILOSOPHY_TOPICS,
  t,
  TEMPLE_INFO,
  type Language,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface PhilosophyViewProps {
  lang: Language;
  selectedTopicId?: string;
  onSelectTopic?: (id: string) => void;
}

export function PhilosophyView({
  lang,
  selectedTopicId,
  onSelectTopic,
}: PhilosophyViewProps) {
  const [localTopicId, setLocalTopicId] = useState(PHILOSOPHY_TOPICS[0].id);
  const [activeVerseId, setActiveVerseId] = useState(GITA_VERSES[0].id);
  const [topicSheetOpen, setTopicSheetOpen] = useState(false);

  const articleRef = useRef<HTMLElement>(null);
  const mobileRailRef = useRef<HTMLDivElement>(null);
  const mobileChipRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeTopicId = selectedTopicId ?? localTopicId;

  const activeIndex = Math.max(
    0,
    PHILOSOPHY_TOPICS.findIndex((topic) => topic.id === activeTopicId),
  );
  const activeTopic = PHILOSOPHY_TOPICS[activeIndex] || PHILOSOPHY_TOPICS[0];
  const prevTopic =
    PHILOSOPHY_TOPICS[
      (activeIndex - 1 + PHILOSOPHY_TOPICS.length) % PHILOSOPHY_TOPICS.length
    ];
  const nextTopic =
    PHILOSOPHY_TOPICS.find((topic) => topic.id === activeTopic.nextTopicId) ||
    PHILOSOPHY_TOPICS[(activeIndex + 1) % PHILOSOPHY_TOPICS.length];

  const activeVerse =
    GITA_VERSES.find((v) => v.id === activeVerseId) || GITA_VERSES[0];

  const scrollArticleIntoView = useCallback(() => {
    const el = articleRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleSelectTopic = useCallback(
    (id: string, options?: { scrollToArticle?: boolean }) => {
      setLocalTopicId(id);
      onSelectTopic?.(id);
      setTopicSheetOpen(false);

      if (options?.scrollToArticle) {
        requestAnimationFrame(() => {
          scrollArticleIntoView();
        });
      }
    },
    [onSelectTopic, scrollArticleIntoView],
  );

  // Keep selected chip centered inside the mobile horizontal chapter strip without shifting vertical scroll
  useEffect(() => {
    const rail = mobileRailRef.current;
    const chipEl = mobileChipRefs.current[activeTopic.id];
    if (!rail || !chipEl) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const targetLeft =
      chipEl.offsetLeft - rail.clientWidth / 2 + chipEl.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeTopic.id]);

  // Lock background scroll and allow Escape key dismissal when mobile topic sheet is open
  useEffect(() => {
    if (!topicSheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTopicSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [topicSheetOpen]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 sm:space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-3 sm:space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr'
            ? 'आध्यात्मिक ज्ञान केंद्र'
            : 'Spiritual Knowledge Centre'}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'श्रीमद्भगवद्गीता ज्ञान आणि सनातन वैदिक तत्त्वज्ञान'
            : 'Bhagavad Gita Wisdom & Timeless Vedic Philosophy'}
        </h1>
        <p className="text-sm sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'जिज्ञासू वाचक, विद्यार्थी आणि साधकांसाठी प्रामाणिक संस्कृत श्लोक, मराठी व इंग्रजी अर्थ आणि रोजच्या जीवनातील मार्गदर्शन.'
            : 'Structured learning guides for curious beginners, students, and seekers—presenting authentic Sanskrit shlokas, Devanagari text, transliteration, English & Marathi translations, and everyday application.'}
        </p>
      </header>

      <SacredOrnament />

      {/* 8-Topic Knowledge Centre Reader */}
      <section
        aria-label={
          lang === 'mr' ? 'अभ्यास विषय वाचन' : 'Philosophy Study Guide'
        }
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
      >
        {/* Mobile & Tablet Compact Topic Selector (Replaces tall stacked wall) */}
        <div className="lg:hidden space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="tabular-nums text-xs uppercase tracking-[0.14em] font-semibold text-[var(--text-secondary)]">
              {lang === 'mr'
                ? `विषय ${activeTopic.number} / ०८`
                : `Topic ${activeTopic.number} of 08`}
            </span>
            <button
              type="button"
              onClick={() => setTopicSheetOpen(true)}
              aria-expanded={topicSheetOpen}
              aria-haspopup="dialog"
              className="min-h-[44px] inline-flex items-center gap-2 px-3.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-primary)] transition-colors cursor-pointer shrink-0"
            >
              <ListFilter
                className="w-3.5 h-3.5 text-[var(--accent-saffron-text)]"
                aria-hidden="true"
              />
              <span>{lang === 'mr' ? 'सर्व ८ विषय' : 'All 8 Topics'}</span>
              <ChevronDown
                className="w-3.5 h-3.5 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Horizontal Scrollable Single-Line Topic Rail */}
          <div
            ref={mobileRailRef}
            role="tablist"
            aria-label={lang === 'mr' ? 'अभ्यास विषय निवडा' : 'Select study topic'}
            className="no-scrollbar relative flex items-center gap-2 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-1"
          >
            {PHILOSOPHY_TOPICS.map((topic) => {
              const selected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  ref={(el) => {
                    mobileChipRefs.current[topic.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() =>
                    handleSelectTopic(topic.id, { scrollToArticle: false })
                  }
                  className={`snap-start min-h-[44px] px-3.5 py-2 rounded-full border text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[var(--accent-saffron-btn)] bg-[var(--accent-saffron-btn)] text-white font-semibold shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <span
                    className={`tabular-nums text-[11px] font-semibold ${
                      selected ? 'text-white/90' : 'text-[var(--accent-gold-text)]'
                    }`}
                  >
                    {topic.number}
                  </span>
                  <span>{t(topic.question, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Sticky Topic Index Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--text-secondary)] px-1 pb-1">
            {lang === 'mr' ? 'अभ्यास विषय (०१ – ०८)' : 'Study Topics (01 – 08)'}
          </p>
          <div className="space-y-2">
            {PHILOSOPHY_TOPICS.map((topic) => {
              const selected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-current={selected ? 'true' : undefined}
                  onClick={() =>
                    handleSelectTopic(topic.id, { scrollToArticle: true })
                  }
                  className={`w-full min-h-[48px] text-left rounded-xl border p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    selected
                      ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`tabular-nums text-xs font-semibold mt-1 ${
                        selected
                          ? 'text-[var(--accent-saffron-text)]'
                          : 'text-[var(--accent-gold-text)]'
                      }`}
                    >
                      {topic.number}
                    </span>
                    <span
                      className={`font-serif text-lg font-semibold leading-snug ${
                        selected
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {t(topic.question, lang)}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[var(--text-secondary)] shrink-0 mt-1 whitespace-nowrap">
                    {topic.verseRef.replace('Bhagavad Gita ', 'BG ')}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Topic Reading Canvas */}
        <article
          ref={articleRef}
          className="scroll-mt-[88px] lg:col-span-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-10"
        >
          <motion.div
            key={activeTopic.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 sm:space-y-7"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 border-b border-[var(--border-subtle)] pb-5 sm:pb-6">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tabular-nums text-xs font-semibold tracking-widest text-[var(--accent-saffron-text)]">
                    {lang === 'mr'
                      ? `विषय ${activeTopic.number} / ०८`
                      : `TOPIC ${activeTopic.number} OF 08`}
                  </span>
                  <span className="text-xs font-semibold text-[var(--accent-gold-text)]">
                    {activeTopic.verseRef}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[var(--text-primary)] leading-tight">
                  {t(activeTopic.question, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[var(--accent-blue-text)] font-medium leading-relaxed">
                  {t(activeTopic.summary, lang)}
                </p>
              </div>

              {activeTopic.image && (
                <figure className="w-44 sm:w-48 mx-auto md:mx-0 shrink-0 space-y-1.5">
                  <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 aspect-[3/4] md:h-48 md:aspect-auto">
                    <ResilientImage
                      src={activeTopic.image}
                      width={activeTopic.imageWidth}
                      height={activeTopic.imageHeight}
                      alt={
                        activeTopic.imageAlt
                          ? t(activeTopic.imageAlt, lang)
                          : t(activeTopic.question, lang)
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {activeTopic.imageCaption && (
                    <figcaption className="text-xs text-[var(--text-secondary)] text-center leading-snug">
                      {t(activeTopic.imageCaption, lang)}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>

            {/* Original Sanskrit Shloka Block */}
            <div className="rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--bg-elevated)]/65 p-4 sm:p-6 space-y-4">
              <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--accent-maroon-text)]">
                {lang === 'mr' ? 'प्रामाणिक श्लोक संदर्भ' : 'Scriptural Reference'} ·{' '}
                {activeTopic.verseRef}
              </p>
              <blockquote className="font-devanagari text-lg sm:text-2xl text-[var(--text-primary)] whitespace-pre-line">
                {activeTopic.sanskrit}
              </blockquote>
              <p className="text-xs sm:text-sm italic text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
                {activeTopic.transliteration}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-subtle)]">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-blue-text)]">
                    English Translation
                  </p>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                    “{activeTopic.englishTranslation}”
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-saffron-text)]">
                    मराठी अर्थ
                  </p>
                  <p className="font-devanagari text-sm sm:text-base text-[var(--text-primary)]">
                    “{activeTopic.marathiTranslation}”
                  </p>
                </div>
              </div>
            </div>

            {/* Clear Explanation */}
            <div className="space-y-3.5 sm:space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                {lang === 'mr' ? 'सोपे स्पष्टीकरण' : 'Simple Explanation'}
              </h3>
              {activeTopic.explanation.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] text-[var(--text-primary)] leading-[1.75] sm:leading-[1.8]"
                >
                  {t(para, lang)}
                </p>
              ))}
            </div>

            {/* Practical Everyday Application */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[var(--accent-saffron-text)]">
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'mr'
                    ? 'दैनंदिन जीवनातील उपयोग'
                    : 'Practical Everyday Application'}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {t(activeTopic.practicalApplication, lang)}
              </p>
            </div>

            {/* Ergonomic Thumb-Zone Topic Stepper Footer */}
            <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectTopic(prevTopic.id, { scrollToArticle: true })
                  }
                  className="flex-1 sm:flex-initial min-h-[46px] inline-flex items-center justify-center gap-2 px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'mr'
                      ? `मागील (${prevTopic.number})`
                      : `Previous (${prevTopic.number})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setTopicSheetOpen(true)}
                  className="lg:hidden min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-primary)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ListFilter className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'mr' ? 'सर्व विषय' : 'Topics'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleSelectTopic(nextTopic.id, { scrollToArticle: true })
                }
                className="min-h-[46px] inline-flex items-center justify-between sm:justify-center gap-2 px-5 rounded-full bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span className="truncate">
                  {nextTopic.number}. {t(nextTopic.question, lang)}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </article>
      </section>

      {/* Selected Verses Explorer + Concise Chaitanya Bhagavata Attribution */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-9 space-y-6">
          <div className="space-y-3 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'mr' ? 'निवडक गीता श्लोक' : 'Selected Gita Verses'}
              </span>
            </div>

            <div className="no-scrollbar flex sm:flex-wrap items-center gap-2 overflow-x-auto -mx-1 px-1 pb-1 sm:pb-0">
              {GITA_VERSES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveVerseId(v.id)}
                  aria-pressed={v.id === activeVerse.id}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    v.id === activeVerse.id
                      ? 'bg-[var(--accent-blue)] text-white border-[var(--accent-blue)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {v.chapterVerse}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeVerse.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 pt-2"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
              {t(activeVerse.theme, lang)}
            </p>
            <blockquote className="font-devanagari text-xl sm:text-2xl text-[var(--text-primary)] whitespace-pre-line">
              {activeVerse.sanskrit}
            </blockquote>
            <p className="text-xs sm:text-sm italic text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
              {activeVerse.transliteration}
            </p>
            <p className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
              “{activeVerse.englishTranslation}”
            </p>
            <p className="font-devanagari text-sm sm:text-base text-[var(--text-primary)] rounded-xl bg-[var(--bg-elevated)]/55 px-4 py-3">
              {activeVerse.marathiTranslation}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-4">
              {t(activeVerse.reflection, lang)}
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="aspect-[710/640] overflow-hidden bg-[var(--bg-elevated)]">
              <ResilientImage
                src={TEMPLE_INFO.prabhupadaImage}
                width={TEMPLE_INFO.prabhupadaWidth}
                height={TEMPLE_INFO.prabhupadaHeight}
                alt={t(MEDIA_ITEMS[1].imageAlt, lang)}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="p-5 space-y-1">
              <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                {t(TEMPLE_INFO.founder, lang)}
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {lang === 'mr'
                  ? '‘भगवद्गीता जशी आहे तशी’ ग्रंथाचे भाष्यकार · ऐतिहासिक छायाचित्र.'
                  : 'Translator and author of Bhagavad Gita As It Is · Authentic archival portrait.'}
              </p>
            </figcaption>
          </figure>

          <div className="rounded-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-elevated)]/70 p-5 sm:p-6 space-y-2.5 flex-1">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--accent-maroon-text)]">
              {KONKAN_VERSE.source}
            </p>
            <p className="font-devanagari text-lg sm:text-xl text-[var(--text-primary)]">
              {KONKAN_VERSE.devanagari}
            </p>
            <p className="text-xs italic text-[var(--text-secondary)]">
              {KONKAN_VERSE.translit}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-primary)]">
              {t(KONKAN_VERSE.shortMeaning, lang)}
            </p>
            <p className="text-xs font-medium text-[var(--accent-blue-text)] pt-2 border-t border-[var(--border-subtle)]">
              {t(KONKAN_VERSE.attribution, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Sheet Topic Index */}
      <AnimatePresence>
        {topicSheetOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setTopicSheetOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="philosophy-topic-sheet-title"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-lg rounded-t-3xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl max-h-[82vh] flex flex-col pb-[max(1rem,env(safe-area-inset-bottom))]"
            >
              {/* Drag Handle */}
              <div className="pt-3 pb-1 flex justify-center shrink-0">
                <span
                  aria-hidden="true"
                  className="w-10 h-1.5 rounded-full bg-[var(--border-subtle)]"
                />
              </div>

              <div className="px-5 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4 shrink-0">
                <div>
                  <h2
                    id="philosophy-topic-sheet-title"
                    className="font-serif text-xl font-semibold text-[var(--text-primary)]"
                  >
                    {lang === 'mr'
                      ? 'अभ्यास विषय निवडा (०१ – ०८)'
                      : 'Choose a Study Topic'}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {lang === 'mr'
                      ? 'विषयावर टॅप केल्यास थेट वाचन सुरू होईल'
                      : 'Tap any question to jump directly to its reading guide'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTopicSheetOpen(false)}
                  aria-label={lang === 'mr' ? 'यादी बंद करा' : 'Close topics list'}
                  className="w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto px-4 py-3 space-y-2">
                {PHILOSOPHY_TOPICS.map((topic) => {
                  const selected = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() =>
                        handleSelectTopic(topic.id, { scrollToArticle: true })
                      }
                      className={`w-full min-h-[56px] rounded-xl border px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent-saffron)] bg-[var(--bg-elevated)]/80'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-elevated)]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`tabular-nums text-xs font-semibold mt-1 shrink-0 ${
                            selected
                              ? 'text-[var(--accent-saffron-text)]'
                              : 'text-[var(--accent-gold-text)]'
                          }`}
                        >
                          {topic.number}
                        </span>
                        <div className="min-w-0">
                          <p className="font-serif text-base font-semibold text-[var(--text-primary)] leading-snug">
                            {t(topic.question, lang)}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {topic.verseRef}
                          </p>
                        </div>
                      </div>

                      {selected && (
                        <Check
                          className="w-4 h-4 text-[var(--accent-saffron-text)] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
