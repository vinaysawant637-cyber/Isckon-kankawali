import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Compass,
  Copy,
  Images,
  MapPin,
  Moon,
  Music,
  Phone,
  Sun,
  Utensils,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { NavigateOptions } from '../App';
import {
  GITA_VERSES,
  MEDIA_ITEMS,
  PHILOSOPHY_TOPICS,
  t,
  TEMPLE_INFO,
  UI_COPY,
  type Language,
  type PageId,
} from '../data/templeData';
import { GoogleSanctuaryMap } from './GoogleSanctuaryMap';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface HomeViewProps {
  lang: Language;
  isDark?: boolean;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenContactModal: () => void;
}

function getISTDarshanStatus() {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const mins = istDate.getHours() * 60 + istDate.getMinutes();
  const isMorningOpen = mins >= 360 && mins < 540;
  const isEveningOpen = mins >= 1080 && mins < 1260;

  let nextNoteKey:
    | 'morningOpenNote'
    | 'eveningOpenNote'
    | 'nextMorningNote'
    | 'nextEveningNote' = 'nextMorningNote';
  if (isMorningOpen) {
    nextNoteKey = 'morningOpenNote';
  } else if (isEveningOpen) {
    nextNoteKey = 'eveningOpenNote';
  } else if (mins >= 540 && mins < 1080) {
    nextNoteKey = 'nextEveningNote';
  }

  return {
    isOpen: isMorningOpen || isEveningOpen,
    nextNoteKey,
    timeFormatted: istDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
  };
}

export function HomeView({
  lang,
  isDark = false,
  onNavigate,
  onOpenContactModal,
}: HomeViewProps) {
  const [istStatus, setIstStatus] = useState(getISTDarshanStatus);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstStatus(getISTDarshanStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const closingVerse = GITA_VERSES[2];
  const galleryPreview = MEDIA_ITEMS.slice(0, 4);
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Kankavli+Bandhkarwadi+Sindhudurg+416602';

  return (
    <div className="space-y-12 sm:space-y-24 pb-8 sm:pb-16">
      {/* SECTION 2: CINEMATIC HERO WITH SUBTLE GPU PARALLAX */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#141B29]"
      >
        <div className="relative min-h-[460px] sm:min-h-[640px] flex items-center">
          <motion.div
            style={{ y: heroImageY }}
            className="absolute inset-x-0 -top-10 -bottom-10 will-change-transform"
          >
            <ResilientImage
              src={TEMPLE_INFO.images.hero}
              width={TEMPLE_INFO.images.heroWidth}
              height={TEMPLE_INFO.images.heroHeight}
              alt="Illustrative warm morning sanctuary prayer hall for ISKCON Kankavli"
              priority={true}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D121B]/92 via-[#0D121B]/78 to-[#0D121B]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D121B]/86 via-transparent to-[#0D121B]/32"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
            <div className="max-w-2xl space-y-5 sm:space-y-6">
              {/* Full Hare Krishna Maha-Mantra */}
              <div className="font-devanagari text-base sm:text-xl text-[#F5C58A] leading-relaxed tracking-wide">
                <p>हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे।</p>
                <p>हरे राम हरे राम, राम राम हरे हरे॥</p>
              </div>

              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-6xl font-semibold text-[#F7F2E8] leading-[1.12]">
                Find Peace. Discover Krishna. Experience Bhakti.
              </h1>

              <p className="text-[15px] sm:text-lg text-[#E5DFD5] leading-relaxed max-w-xl">
                Come as you are to ISKCON Kankavli in Bandhkarwadi,
                Sindhudurg—a serene neighborhood sanctuary for darshan, kirtan
                meditation, Bhagavad Gita wisdom, and pure vegetarian
                hospitality.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-sm sm:text-base font-medium transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Plan Your Visit
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-[#F7F2E8]/45 bg-[#141B29]/55 hover:bg-[#141B29]/80 text-[#F7F2E8] text-sm sm:text-base font-medium transition-colors cursor-pointer active:scale-[0.98]"
                >
                  Discover Krishna Consciousness
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TEMPLE TIMINGS BANNER */}
      <section
        aria-label="Temple Timings"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div
          data-dark-surface="true"
          className="relative rounded-2xl border border-[#D4AF37]/45 bg-[#0D131F] text-[#FAF7F0] overflow-hidden shadow-[0_14px_40px_-14px_rgba(10,14,23,0.55),0_0_24px_-8px_rgba(212,175,55,0.2)]"
        >
          {/* Subtle golden top-left ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.14),transparent_55%)]"
          />

          <div className="relative grid grid-cols-2 lg:grid-cols-[1.32fr_1fr_1fr_1.05fr] divide-y lg:divide-y-0 divide-[#D4AF37]/20">
            {/* Column 1: Temple Timings Intro + Golden Lotus Divider */}
            <div className="col-span-2 lg:col-span-1 p-5 sm:p-7 flex flex-col justify-between gap-4 lg:border-r border-[#D4AF37]/20">
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 flex items-center justify-center shrink-0 text-[#E5B94E] shadow-[0_0_16px_-4px_rgba(212,175,55,0.35)]">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F0] leading-tight">
                    Temple Timings
                  </h2>
                  <p className="text-xs sm:text-sm text-[#CFC8BC] leading-relaxed">
                    Plan your visit and be a part of our spiritual journey.
                  </p>
                  <p className="text-xs text-[#E5B94E] tabular-nums pt-0.5">
                    {istStatus.isOpen
                      ? t(UI_COPY.home.openNow, lang)
                      : t(UI_COPY.home[istStatus.nextNoteKey], lang)}{' '}
                    · IST {istStatus.timeFormatted}
                  </p>
                </div>
              </div>

              {/* Delicate Golden Lotus Ornament */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-2.5 pt-0.5"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-[#D4AF37]/75" />
                <span className="w-1 h-1 rounded-full bg-[#D4AF37]/80" />
                <svg
                  viewBox="0 0 48 22"
                  fill="none"
                  className="w-9 h-4.5 text-[#E5B94E] shrink-0"
                >
                  <path
                    d="M24 3C25.6 6.8 26.5 10 26.5 13C26.5 15.6 25.3 17.5 24 18.8C22.7 17.5 21.5 15.6 21.5 13C21.5 10 22.4 6.8 24 3Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    fill="currentColor"
                    fillOpacity="0.16"
                  />
                  <path
                    d="M21 17.8C17.3 17.3 14.3 15 13 11.6C16.2 12 19 13.7 20.8 16.4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27 17.8C30.7 17.3 33.7 15 35 11.6C31.8 12 29 13.7 27.2 16.4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17.5 18.8C13.8 19.2 10.6 18 8.5 15.5C11.8 15.3 14.8 16.3 17.2 18"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                  <path
                    d="M30.5 18.8C34.2 19.2 37.4 18 39.5 15.5C36.2 15.3 33.2 16.3 30.8 18"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="w-1 h-1 rounded-full bg-[#D4AF37]/80" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/40 to-[#D4AF37]/75" />
              </div>
            </div>

            {/* Column 2: Morning Darshan with Warm Dawn Backdrop */}
            <div className="relative overflow-hidden p-4 sm:p-6 lg:p-7 flex flex-col justify-center gap-2 border-r border-[#D4AF37]/20">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <ResilientImage
                  src={TEMPLE_INFO.images.hero}
                  width={TEMPLE_INFO.images.heroWidth}
                  height={TEMPLE_INFO.images.heroHeight}
                  alt=""
                  className="w-full h-full object-cover object-center opacity-35 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#16131C]/92 via-[#5E2D0F]/68 to-[#0D131F]/95" />
              </div>

              <div className="relative z-10 space-y-1.5 sm:space-y-2">
                <div className="space-y-1">
                  <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-[#FBBF24]" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-semibold text-[#FBBF24] tracking-wide">
                    Morning
                  </p>
                </div>
                <p className="tabular-nums text-lg sm:text-[26px] font-semibold text-[#FAF7F0] leading-tight">
                  {t(TEMPLE_INFO.morningHours, lang)}
                </p>
                <p className="text-[11px] sm:text-sm text-[#D6CFC4]">
                  Darshan &amp; Aarti
                </p>
              </div>
            </div>

            {/* Column 3: Evening Darshan with Twilight Indigo Backdrop */}
            <div className="relative overflow-hidden p-4 sm:p-6 lg:p-7 flex flex-col justify-center gap-2 lg:border-r border-[#D4AF37]/20">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <ResilientImage
                  src={TEMPLE_INFO.images.hero}
                  width={TEMPLE_INFO.images.heroWidth}
                  height={TEMPLE_INFO.images.heroHeight}
                  alt=""
                  className="w-full h-full object-cover object-right opacity-28 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0D131F]/92 via-[#172855]/68 to-[#090F1D]/96" />
              </div>

              <div className="relative z-10 space-y-1.5 sm:space-y-2">
                <div className="space-y-1">
                  <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-[#8EC0FF]" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-semibold text-[#8EC0FF] tracking-wide">
                    Evening
                  </p>
                </div>
                <p className="tabular-nums text-lg sm:text-[26px] font-semibold text-[#FAF7F0] leading-tight">
                  {t(TEMPLE_INFO.eveningHours, lang)}
                </p>
                <p className="text-[11px] sm:text-sm text-[#D6CFC4]">
                  Darshan, Aarti &amp; Kirtan
                </p>
              </div>
            </div>

            {/* Column 4: Festivals & Events Calendar CTA */}
            <div className="col-span-2 lg:col-span-1 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div className="flex items-start sm:flex-col gap-3">
                <div className="w-10 h-10 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 flex items-center justify-center text-[#FBBF24] shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-[#CFC8BC] leading-relaxed">
                  For festival dates and special events, check our calendar.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => onNavigate('sunday')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border border-[#D4AF37]/65 hover:border-[#FBBF24] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#FDE68A] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Calendar
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <div>
                  <button
                    type="button"
                    onClick={onOpenContactModal}
                    className="min-h-[44px] sm:min-h-0 inline-flex items-center text-xs text-[#CFC8BC] hover:text-[#FDE68A] transition-colors cursor-pointer"
                  >
                    Confirm timings or ask a question →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WELCOME TO ISKCON KANKAVLI + SRILA PRABHUPADA PORTRAIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-gold-text)]">
            Welcome to ISKCON Kankavli
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
            “Come as you are. Experience peace. Discover Krishna.”
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Whether you are traveling through Sindhudurg, studying nearby,
            gathering with your family, or simply seeking five quiet minutes of
            prayer, ISKCON Kankavli opens its doors without formality.
          </p>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Guided by the vision of Founder-Acharya{' '}
            <strong className="font-semibold text-[var(--text-primary)]">
              His Divine Grace A.C. Bhaktivedanta Swami Prabhupada
            </strong>
            , the center shares authentic Gaudiya Vaishnava devotion through
            Maha-mantra kirtan, Bhagavad Gita study, and warm vegetarian
            hospitality.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Our Story &amp; Lineage
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('philosophy', { topicId: PHILOSOPHY_TOPICS[7].id })
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              What is Krishna Consciousness?
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs max-w-sm mx-auto lg:max-w-none">
            <ResilientImage
              src={TEMPLE_INFO.prabhupadaImage}
              width={TEMPLE_INFO.prabhupadaWidth}
              height={TEMPLE_INFO.prabhupadaHeight}
              alt="Authentic archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada"
              className="w-full h-72 sm:h-96 object-cover object-top"
            />
            <figcaption className="p-4 sm:p-5 space-y-1">
              <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                {t(TEMPLE_INFO.founder, lang)}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Founder-Acharya of the International Society for Krishna
                Consciousness (1896–1977)
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <SacredOrnament className="max-w-lg mx-auto px-4" />

      {/* SECTION 5: EXPERIENCE TEMPLE LIFE — RESPONSIVE BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
            Experience Temple Life
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            Four Simple Doorways into Devotion
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* 01. Darshan — Featured Left Altar Bento Card */}
          <article
            data-dark-surface="true"
            className="group relative lg:col-span-5 rounded-2xl overflow-hidden border border-[#D4AF37]/45 hover:border-[#FBBF24]/75 bg-[#0D131F] text-[#FAF7F0] min-h-[380px] sm:min-h-[500px] lg:min-h-full flex flex-col justify-between shadow-[0_14px_40px_-14px_rgba(10,14,23,0.55),0_0_24px_-8px_rgba(212,175,55,0.18)] transition-colors"
          >
            {/* Full-Height Authentic Altar Photograph */}
            <div className="absolute inset-0 overflow-hidden">
              <ResilientImage
                src={TEMPLE_INFO.altarImage}
                width={TEMPLE_INFO.altarWidth}
                height={TEMPLE_INFO.altarHeight}
                alt="Authentic darshan photograph of Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai at ISKCON Kankavli"
                className="w-full h-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0D131F]/45 via-transparent to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D131F] via-[#0D131F]/92 via-[38%] to-transparent"
              />
            </div>

            {/* Top Kicker Badge */}
            <div className="relative z-10 p-5 sm:p-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/45 bg-[#0D131F]/80 backdrop-blur-xs text-xs font-medium text-[#FDE68A]">
                <svg
                  viewBox="0 0 24 16"
                  fill="none"
                  className="w-4 h-3 text-[#FBBF24] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12 1.5C13.2 4.2 13.8 6.6 13.8 8.8C13.8 10.6 12.9 12 12 13C11.1 12 10.2 10.6 10.2 8.8C10.2 6.6 10.8 4.2 12 1.5Z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    fill="currentColor"
                    fillOpacity="0.25"
                  />
                  <path
                    d="M9.6 12.4C6.8 12 4.6 10.3 3.6 7.8C6 8.1 8.1 9.4 9.4 11.4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14.4 12.4C17.2 12 19.4 10.3 20.4 7.8C18 8.1 15.9 9.4 14.6 11.4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                01 · Darshan
              </span>
            </div>

            {/* Bottom Editorial Content + Subtle Gold Lotus Flourish */}
            <div className="relative z-10 p-6 sm:p-7 pt-24 space-y-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F0] leading-tight">
                Stillness Before the Altar
              </h3>
              <p className="text-sm sm:text-[15px] text-[#D6CFC4] leading-relaxed max-w-md">
                Behold Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura
                Nitai during quiet morning ({t(TEMPLE_INFO.morningHours, lang)}) or
                evening ({t(TEMPLE_INFO.eveningHours, lang)}) hours at Bandhkarwadi.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="inline-flex items-center gap-2 min-h-[44px] rounded-lg px-2 -ml-2 hover:bg-white/5 text-sm font-medium text-[#FBBF24] hover:text-[#FDE68A] transition-colors cursor-pointer"
                >
                  See First-Time Visitor Guide
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Subtle Golden Lotus Corner Ornament */}
              <svg
                viewBox="0 0 110 72"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-3 w-24 h-16 text-[#D4AF37]/40"
              >
                <path
                  d="M55 14C59 25 61 34 61 42C61 49 58 54 55 58C52 54 49 49 49 42C49 34 51 25 55 14Z"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M48 56C38 54 30 47 26 37C35 38 42 43 47 51"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M62 56C72 54 80 47 84 37C75 38 68 43 63 51"
                  stroke="currentColor"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
                <path
                  d="M40 59C29 60 20 57 14 49C23 48 32 51 39 57"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M70 59C81 60 90 57 96 49C87 48 78 51 71 57"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <path
                  d="M4 66C20 56 36 58 55 62C74 66 90 62 106 54"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeOpacity="0.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </article>

          {/* Right Stack: Kirtan + Prasadam (Top Row) & Bhagavad Gita (Bottom Wide Card) */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 flex-1">
              {/* 02. Kirtan */}
              <article
                data-dark-surface="true"
                className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 hover:border-[#FBBF24]/75 bg-[#0D131F] text-[#FAF7F0] flex flex-col shadow-[0_12px_32px_-14px_rgba(10,14,23,0.5)] transition-colors"
              >
                <div className="relative h-44 sm:h-40 xl:absolute xl:inset-y-0 xl:left-0 xl:w-[46%] xl:h-full overflow-hidden shrink-0">
                  <ResilientImage
                    src={TEMPLE_INFO.images.kirtan}
                    width={TEMPLE_INFO.images.kirtanWidth}
                    height={TEMPLE_INFO.images.kirtanHeight}
                    alt="Devotional kirtan gathering with harmonium, mridanga, and karatalas"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D131F] via-[#0D131F]/40 to-transparent xl:hidden"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden xl:block absolute inset-0 bg-[linear-gradient(to_right,rgba(13,19,31,0.12)_0%,rgba(13,19,31,0.85)_58%,#0D131F_92%)]"
                  />
                </div>

                <div className="relative z-10 p-5 sm:p-6 pt-2 xl:pt-6 xl:pl-[46%] flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#D4AF37]/40 bg-[#131C2E]/90 text-xs font-medium text-[#FDE68A]">
                      <Music className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                      02 · Kirtan
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F0] leading-snug">
                      Congregational Mantra Meditation
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#CFC8BC] leading-relaxed">
                      Listen or sing softly to the Hare Krishna Maha-mantra with
                      harmonium, mridanga, and karatalas.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('sunday')}
                      className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg px-2 -ml-2 hover:bg-white/5 text-sm font-medium text-[#FBBF24] hover:text-[#FDE68A] transition-colors cursor-pointer"
                    >
                      Explore Gatherings
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* 03. Prasadam */}
              <article
                data-dark-surface="true"
                className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 hover:border-[#FBBF24]/75 bg-[#0D131F] text-[#FAF7F0] flex flex-col shadow-[0_12px_32px_-14px_rgba(10,14,23,0.5)] transition-colors"
              >
                <div className="relative h-44 sm:h-40 xl:absolute xl:inset-y-0 xl:left-0 xl:w-[46%] xl:h-full overflow-hidden shrink-0">
                  <ResilientImage
                    src={TEMPLE_INFO.images.prasadam}
                    width={TEMPLE_INFO.images.prasadamWidth}
                    height={TEMPLE_INFO.images.prasadamHeight}
                    alt="Pure vegetarian temple prasadam served on a traditional plate"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D131F] via-[#0D131F]/40 to-transparent xl:hidden"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden xl:block absolute inset-0 bg-[linear-gradient(to_right,rgba(13,19,31,0.12)_0%,rgba(13,19,31,0.85)_58%,#0D131F_92%)]"
                  />
                </div>

                <div className="relative z-10 p-5 sm:p-6 pt-2 xl:pt-6 xl:pl-[46%] flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#D4AF37]/40 bg-[#131C2E]/90 text-xs font-medium text-[#FDE68A]">
                      <Utensils className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                      03 · Prasadam
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F0] leading-snug">
                      Sanctified Vegetarian Hospitality
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#CFC8BC] leading-relaxed">
                      Pure vegetarian food offered first in gratitude becomes a
                      joyful bridge of warmth and community fellowship.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('sunday')}
                      className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg px-2 -ml-2 hover:bg-white/5 text-sm font-medium text-[#FBBF24] hover:text-[#FDE68A] transition-colors cursor-pointer"
                    >
                      About Sunday Feast
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* 04. Bhagavad Gita — Wide Knowledge Bento Card */}
            <article
              data-dark-surface="true"
              className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 hover:border-[#FBBF24]/75 bg-[#0D131F] text-[#FAF7F0] flex flex-col shadow-[0_12px_32px_-14px_rgba(10,14,23,0.5)] transition-colors"
            >
              {/* Left Authentic Bhagavad Gita Yatharoop Photo */}
              <div className="relative h-48 sm:h-auto sm:absolute sm:inset-y-0 sm:left-0 sm:w-[38%] overflow-hidden shrink-0">
                <ResilientImage
                  src={TEMPLE_INFO.gitaBookImage}
                  width={TEMPLE_INFO.gitaBookWidth}
                  height={TEMPLE_INFO.gitaBookHeight}
                  alt="Shrimad Bhagavad Gita Yatharoop edition with peacock feather"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D131F] via-[#0D131F]/40 to-transparent sm:hidden"
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 bg-[linear-gradient(to_right,rgba(13,19,31,0.08)_0%,rgba(13,19,31,0.84)_62%,#0D131F_94%)]"
                />
              </div>

              {/* Subtle Warm Sunset Temple Silhouette Accent on Far Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-1/3 overflow-hidden"
              >
                <ResilientImage
                  src={TEMPLE_INFO.images.hero}
                  width={TEMPLE_INFO.images.heroWidth}
                  height={TEMPLE_INFO.images.heroHeight}
                  alt=""
                  className="w-full h-full object-cover object-right opacity-18"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0D131F] via-[#0D131F]/85 to-[#3D2212]/65" />
              </div>

              <div className="relative z-10 p-5 sm:p-6 md:p-7 pt-2 sm:pt-6 md:pt-7 sm:pl-[40%] space-y-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#D4AF37]/40 bg-[#131C2E]/90 text-xs font-medium text-[#FDE68A]">
                  <BookOpen className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                  04 · Bhagavad Gita
                </span>
                <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FAF7F0] leading-snug">
                  Timeless Wisdom for Everyday Clarity
                </h3>
                <p className="text-sm text-[#CFC8BC] leading-relaxed max-w-xl">
                  Explore practical teachings on Krishna, the eternal soul,
                  karma, dharma, and bhakti-yoga written clearly for curious
                  guests.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('philosophy', { topicId: 'what-is-bhagavad-gita' })
                    }
                    className="inline-flex items-center gap-2 min-h-[44px] rounded-lg px-2 -ml-2 hover:bg-white/5 text-sm font-medium text-[#FBBF24] hover:text-[#FDE68A] transition-colors cursor-pointer"
                  >
                    Open Knowledge Centre
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 8: DEVOTIONAL GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
              <Images className="w-4 h-4" aria-hidden="true" />
              <span>Devotional Gallery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
              Darshan, Lineage &amp; Sacred Texts
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('media')}
            className="min-h-[44px] self-start sm:self-auto text-sm font-medium text-[var(--accent-blue-text)] hover:text-[var(--accent-saffron-text)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            Open Full Gallery <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="no-scrollbar flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 gap-3.5 sm:gap-5 pb-1">
          {galleryPreview.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('media', { mediaId: item.id })}
              className="group w-[76vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start text-left rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]/70 transition-colors cursor-pointer"
            >
              <div className="overflow-hidden h-44 sm:h-52">
                <ResilientImage
                  src={item.image}
                  width={item.width}
                  height={item.height}
                  alt={t(item.imageAlt, lang)}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    item.isAuthenticPhoto
                      ? 'object-top'
                      : item.id === 'media-krishna-art'
                      ? 'object-[50%_22%]'
                      : 'object-center'
                  }`}
                />
              </div>
              <div className="p-4 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-gold-text)]">
                  {t(item.categoryLabel, lang)}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)] leading-snug line-clamp-1">
                  {t(item.title, lang)}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {t(item.caption, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 9: VISIT KANKAVLI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue-text)]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Visit Kankavli</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
              Find Us in Bandhkarwadi, Sindhudurg
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[var(--text-primary)]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[var(--accent-saffron-text)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium">{t(TEMPLE_INFO.addressLine1, lang)}</p>
                  <p className="text-[var(--text-secondary)]">
                    {t(TEMPLE_INFO.addressLine2, lang)}, {t(TEMPLE_INFO.statePin, lang)}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                    Morning {t(TEMPLE_INFO.morningHours, lang)} · Evening{' '}
                    {t(TEMPLE_INFO.eveningHours, lang)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pt-0.5">
                <Phone
                  className="w-4 h-4 text-[var(--accent-blue-text)] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center font-medium text-[var(--text-primary)] hover:text-[var(--accent-saffron-text)] transition-colors tabular-nums"
                >
                  Phone: {TEMPLE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors"
              >
                Open in Google Maps <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  const fullAddr = `${TEMPLE_INFO.addressLine1.en}, ${TEMPLE_INFO.addressLine2.en}, ${TEMPLE_INFO.statePin.en}`;
                  navigator.clipboard?.writeText(fullAddr).then(() => {
                    setCopiedAddress(true);
                    window.setTimeout(() => setCopiedAddress(false), 2200);
                  });
                }}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {copiedAddress ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--status-success)]" aria-hidden="true" />
                    <span>{lang === 'mr' ? 'पत्ता कॉपी झाला' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--accent-gold-text)]" aria-hidden="true" />
                    <span>{lang === 'mr' ? 'पत्ता कॉपी करा' : 'Copy Address'}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('visit')}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Visitor &amp; Travel Guide
              </button>
            </div>
          </div>

          {/* Architectural Interactive Map Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[var(--bg-surface)] shadow-[0_14px_34px_-16px_rgba(10,14,23,0.45)]">
              {/* Top Orientation Strip */}
              <div className="flex items-center justify-between gap-3 px-4 py-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin
                    className="w-4 h-4 text-[var(--accent-saffron-text)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                    Bandhkarwadi, Kankavli · 416602
                  </span>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-blue-text)] hover:text-[var(--accent-saffron-text)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'mr' ? 'दिशा पहा' : 'Directions'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Interactive Google Map Canvas */}
              <GoogleSanctuaryMap
                lang={lang}
                isDark={isDark}
                heightClass="h-64 sm:h-72 lg:h-[300px]"
              />

              {/* Arrival Landmarks Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] text-xs">
                <div className="px-4 py-2.5">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {lang === 'mr' ? 'जवळची खूण' : 'Landmark'}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {lang === 'mr' ? 'शाळा क्र. २ जवळ' : 'Near School No. 2'}
                  </p>
                </div>
                <div className="px-4 py-2.5">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {lang === 'mr' ? 'रेल्वे मार्ग' : 'Rail Station'}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {lang === 'mr' ? 'कणकवली (KKW) · रिक्षा' : 'Kankavli (KKW) · Auto'}
                  </p>
                </div>
                <div className="px-4 py-2.5">
                  <p className="font-semibold text-[var(--text-primary)]">
                    {lang === 'mr' ? 'महामार्ग' : 'Highway'}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {lang === 'mr' ? 'मुंबई-गोवा NH 66' : 'Mumbai–Goa NH 66'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: SPIRITUAL CLOSING */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 pt-4">
        <SacredOrnament className="max-w-xs mx-auto" />
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          “May your visit bring stillness to the mind and warmth to the heart.”
        </h2>
        <div className="space-y-2 pt-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold-text)]">
            {closingVerse.chapterVerse}
          </p>
          <p className="font-devanagari text-lg sm:text-xl text-[var(--text-primary)] whitespace-pre-line leading-relaxed">
            {closingVerse.sanskrit}
          </p>
          <p className="text-xs italic text-[var(--text-secondary)] whitespace-pre-line">
            {closingVerse.transliteration}
          </p>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
            “{closingVerse.englishTranslation}”
          </p>
        </div>
      </section>
    </div>
  );
}
