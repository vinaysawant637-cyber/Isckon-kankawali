import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Images,
  MapPin,
  Phone,
  Sparkles,
  Sunrise,
  Sunset,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { NavigateOptions } from '../App';
import {
  FESTIVALS_CALENDAR,
  GITA_VERSES,
  KONKAN_VERSE,
  MEDIA_ITEMS,
  PHILOSOPHY_TOPICS,
  TEMPLE_INFO,
  type PageId,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface HomeViewProps {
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

  let nextNote = 'Next darshan at 6:00 AM';
  if (isMorningOpen) {
    nextNote = 'Morning darshan open until 9:00 AM';
  } else if (isEveningOpen) {
    nextNote = 'Evening darshan open until 9:00 PM';
  } else if (mins >= 540 && mins < 1080) {
    nextNote = 'Next darshan at 6:00 PM';
  }

  return {
    isOpen: isMorningOpen || isEveningOpen,
    nextNote,
    timeFormatted: istDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
  };
}

export function HomeView({ onNavigate, onOpenContactModal }: HomeViewProps) {
  const [istStatus, setIstStatus] = useState(getISTDarshanStatus);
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

  const featuredVerse = GITA_VERSES[0];
  const closingVerse = GITA_VERSES[2];
  const galleryPreview = MEDIA_ITEMS.slice(0, 4);
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Kankavli+Bandhkarwadi+Sindhudurg+416602';

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* SECTION 2: CINEMATIC HERO WITH SUBTLE GPU PARALLAX */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#141B29]"
      >
        <div className="relative min-h-[560px] sm:min-h-[640px] flex items-center">
          <motion.div
            style={{ y: heroImageY }}
            className="absolute inset-x-0 -top-10 -bottom-10 will-change-transform"
          >
            <ResilientImage
              src={TEMPLE_INFO.images.hero}
              alt="Illustrative warm morning sanctuary prayer hall for ISKCON Kankavli"
              priority={true}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D121B]/92 via-[#0D121B]/76 to-[#0D121B]/42"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D121B]/84 via-transparent to-[#0D121B]/32"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="max-w-2xl space-y-6">
              {/* Full Hare Krishna Maha-Mantra */}
              <div className="font-devanagari text-lg sm:text-xl text-[#F5C58A] leading-relaxed tracking-wide">
                <p>हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे।</p>
                <p>हरे राम हरे राम, राम राम हरे हरे॥</p>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F7F2E8] leading-[1.12]">
                Find Peace. Discover Krishna. Experience Bhakti.
              </h1>

              <p className="text-base sm:text-lg text-[#E5DFD5] leading-relaxed max-w-xl">
                Come as you are to ISKCON Kankavli in Bandhkarwadi,
                Sindhudurg—a serene neighborhood sanctuary for darshan, kirtan
                meditation, Bhagavad Gita wisdom, and pure vegetarian
                hospitality.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-white text-sm sm:text-base font-medium transition-colors cursor-pointer"
                >
                  Plan Your Visit
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('philosophy')}
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-[#F7F2E8]/45 bg-[#141B29]/55 hover:bg-[#141B29]/80 text-[#F7F2E8] text-sm sm:text-base font-medium transition-colors cursor-pointer"
                >
                  Discover Krishna Consciousness
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: MODERN ARCHITECTURAL DARSHAN RIBBON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-subtle)]">
            {/* Live Status Column */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-4 bg-[var(--bg-elevated)]/40">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    {istStatus.isOpen && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--status-success)] opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                        istStatus.isOpen
                          ? 'bg-[var(--status-success)]'
                          : 'bg-[var(--accent-gold)]'
                      }`}
                    />
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--text-primary)]">
                    {istStatus.isOpen ? 'Open for Darshan' : 'Sanctuary Hours'}
                  </span>
                </div>
                <p className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {istStatus.nextNote}
                </p>
              </div>
              <p className="tabular-nums text-xs text-[var(--text-secondary)]">
                Kankavli IST · {istStatus.timeFormatted}
              </p>
            </div>

            {/* Morning & Evening Schedule Columns */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
              <div className="p-6 sm:p-7 flex flex-col justify-center gap-1.5">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[var(--accent-saffron)]">
                  <Sunrise className="w-4 h-4" aria-hidden="true" />
                  <span>Morning</span>
                </div>
                <p className="tabular-nums text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {TEMPLE_INFO.morningHours}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Daily morning altar darshan
                </p>
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-center gap-1.5">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[var(--accent-blue)]">
                  <Sunset className="w-4 h-4" aria-hidden="true" />
                  <span>Evening</span>
                </div>
                <p className="tabular-nums text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {TEMPLE_INFO.eveningHours}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Evening arati &amp; kirtan atmosphere
                </p>
              </div>
            </div>

            {/* Direct Temple Desk Actions */}
            <div className="lg:col-span-3 p-6 sm:p-7 flex flex-col justify-between gap-4">
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Festival or Ekadashi schedules may vary—call ahead to confirm.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-white text-xs font-medium transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  {TEMPLE_INFO.phoneShort}
                </a>
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="text-xs font-medium text-[var(--accent-blue)] hover:text-[var(--accent-saffron)] transition-colors cursor-pointer"
                >
                  Visit Guide →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WELCOME TO ISKCON KANKAVLI + SRILA PRABHUPADA PORTRAIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-gold)]">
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
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Our Story &amp; Lineage
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('philosophy', { topicId: PHILOSOPHY_TOPICS[7].id })
              }
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              What is Krishna Consciousness?
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs">
            <ResilientImage
              src={TEMPLE_INFO.prabhupadaImage}
              alt="Authentic archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada"
              className="w-full h-80 sm:h-96 object-cover object-top"
            />
            <figcaption className="p-5 space-y-1">
              <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                {TEMPLE_INFO.founder}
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

      {/* SECTION 5: EXPERIENCE TEMPLE LIFE — BALANCED ASYMMETRIC LAYOUT (ZERO GAP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
            Experience Temple Life
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
            Four Simple Doorways into Devotion
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 1. Darshan — Real ISKCON Kankavli Altar Spotlight (fills vertical height seamlessly) */}
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] overflow-hidden">
              <ResilientImage
                src={TEMPLE_INFO.altarImage}
                alt="Authentic darshan photograph of Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai at ISKCON Kankavli"
                className="w-full h-full object-cover object-center"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0D121B]/80 text-[#F7F2E8] text-xs font-medium">
                01 · Darshan
              </span>
            </div>
            <div className="p-6 sm:p-7 space-y-3 border-t border-[var(--border-subtle)] shrink-0">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Stillness Before the Altar
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Behold Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura
                Nitai during quiet morning ({TEMPLE_INFO.morningHours}) or
                evening ({TEMPLE_INFO.eveningHours}) hours at Bandhkarwadi.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('visit')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-saffron)] hover:text-[var(--accent-saffron-hover)] pt-1 cursor-pointer"
              >
                See First-Time Visitor Guide <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Kirtan + Prasadam + Bhagavad Gita */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 2. Kirtan */}
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col">
              <ResilientImage
                src={TEMPLE_INFO.images.kirtan}
                alt="Illustrative devotional kirtan instruments"
                className="w-full h-44 object-cover shrink-0"
              />
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--accent-gold)]">
                    02 · Kirtan
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    Congregational Mantra Meditation
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Listen or sing softly to the Hare Krishna Maha-mantra with
                    harmonium, mridanga, and karatalas.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('sunday')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-blue)] hover:text-[var(--accent-saffron)] pt-2 cursor-pointer"
                >
                  Explore Gatherings <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3. Prasadam */}
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col">
              <ResilientImage
                src={TEMPLE_INFO.images.prasadam}
                alt="Illustrative pure vegetarian temple prasadam"
                className="w-full h-44 object-cover shrink-0"
              />
              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--accent-gold)]">
                    03 · Prasadam
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    Sanctified Vegetarian Hospitality
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    Pure vegetarian food offered first in gratitude becomes a
                    joyful bridge of warmth and community fellowship.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('sunday')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-blue)] hover:text-[var(--accent-saffron)] pt-2 cursor-pointer"
                >
                  About Sunday Feast <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4. Bhagavad Gita — Wide Elevated Panel with Real Gita Book Photo */}
            <div className="sm:col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/75 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <ResilientImage
                src={TEMPLE_INFO.gitaBookImage}
                alt="Shrimad Bhagavad Gita Yatharoop edition with peacock feather"
                className="w-full sm:w-32 h-36 sm:h-32 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--accent-saffron)]">
                  04 · Bhagavad Gita
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Timeless Wisdom for Everyday Clarity
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Explore practical teachings on Krishna, the eternal soul,
                  karma, dharma, and bhakti-yoga written clearly for curious
                  guests.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('philosophy', { topicId: 'what-is-bhagavad-gita' })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-saffron)] hover:text-[var(--accent-saffron-hover)] cursor-pointer"
                >
                  Open Knowledge Centre <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: UPCOMING FESTIVALS */}
      <section className="bg-[var(--bg-elevated)]/65 border-y border-[var(--border-subtle)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Vaishnava Calendar</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                Sacred Festivals Celebrated
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md">
              Call{' '}
              <a
                href={TEMPLE_INFO.phoneHref}
                className="font-medium text-[var(--accent-blue)] hover:underline tabular-nums"
              >
                {TEMPLE_INFO.phoneDisplay}
              </a>{' '}
              for local festival timings prior to each lunar date.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FESTIVALS_CALENDAR.map((fest) => (
              <article
                key={fest.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3"
              >
                <p className="text-xs font-semibold text-[var(--accent-saffron)]">
                  {fest.season}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {fest.name}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-gold)]">
                  {fest.lunarTiming} · {fest.observance}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {fest.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: BHAGAVAD GITA WISDOM + SHORT CHAITANYA BHAGAVATA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
                {featuredVerse.chapterVerse}
              </span>
              <span className="text-xs font-medium text-[var(--accent-gold)]">
                {featuredVerse.theme}
              </span>
            </div>

            <blockquote className="font-devanagari text-xl sm:text-2xl text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
              {featuredVerse.sanskrit}
            </blockquote>

            <p className="text-xs sm:text-sm italic text-[var(--text-secondary)] whitespace-pre-line">
              {featuredVerse.transliteration}
            </p>

            <div className="space-y-2.5 pt-1">
              <p className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] leading-snug">
                “{featuredVerse.englishTranslation}”
              </p>
              <p className="font-devanagari text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent-gold)]/60 pl-3">
                {featuredVerse.marathiTranslation}
              </p>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {featuredVerse.reflection}
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigate('philosophy')}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              Explore Philosophy
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-elevated)]/70 p-7 sm:p-10 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-maroon)]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{KONKAN_VERSE.source}</span>
            </div>
            <p className="font-devanagari text-2xl sm:text-3xl text-[var(--text-primary)] leading-relaxed">
              {KONKAN_VERSE.devanagari}
            </p>
            <p className="text-xs italic text-[var(--text-secondary)]">
              {KONKAN_VERSE.translit}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
              {KONKAN_VERSE.shortMeaning}
            </p>
          </div>
          <p className="text-xs font-medium text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
            {KONKAN_VERSE.attribution}
          </p>
        </div>
      </section>

      {/* SECTION 8: DEVOTIONAL GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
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
            className="text-sm font-medium text-[var(--accent-blue)] hover:text-[var(--accent-saffron)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            Open Full Gallery <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {galleryPreview.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('media', { mediaId: item.id })}
              className="group text-left rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]/70 transition-colors cursor-pointer"
            >
              <div className="overflow-hidden h-52">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    item.isAuthenticPhoto ? 'object-top' : 'object-center'
                  }`}
                />
              </div>
              <div className="p-4 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
                  {item.categoryLabel}
                </p>
                <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)] line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 9: VISIT KANKAVLI */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue)]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Visit Kankavli</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
              Find Us in Bandhkarwadi, Sindhudurg
            </h2>
            <div className="space-y-2 text-sm sm:text-base text-[var(--text-primary)]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-[var(--accent-saffron)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium">{TEMPLE_INFO.addressLine1}</p>
                  <p className="text-[var(--text-secondary)]">
                    {TEMPLE_INFO.addressLine2}, {TEMPLE_INFO.statePin}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 tabular-nums">
                    Morning {TEMPLE_INFO.morningHours} · Evening{' '}
                    {TEMPLE_INFO.eveningHours}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <Phone
                  className="w-4 h-4 text-[var(--accent-blue)] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="font-medium text-[var(--text-primary)] hover:text-[var(--accent-saffron)] transition-colors tabular-nums"
                >
                  Phone: {TEMPLE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors"
            >
              Open in Google Maps <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('visit')}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Visitor &amp; Travel Guide
            </button>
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
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold)]">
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
