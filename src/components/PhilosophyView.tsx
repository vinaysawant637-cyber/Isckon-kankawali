import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import {
  GITA_VERSES,
  KONKAN_VERSE,
  PHILOSOPHY_TOPICS,
  TEMPLE_INFO,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface PhilosophyViewProps {
  selectedTopicId?: string;
  onSelectTopic?: (id: string) => void;
}

export function PhilosophyView({
  selectedTopicId,
  onSelectTopic,
}: PhilosophyViewProps) {
  const [localTopicId, setLocalTopicId] = useState(PHILOSOPHY_TOPICS[0].id);
  const [activeVerseId, setActiveVerseId] = useState(GITA_VERSES[0].id);

  const activeTopicId = selectedTopicId ?? localTopicId;
  const setActiveTopicId = (id: string) => {
    setLocalTopicId(id);
    onSelectTopic?.(id);
  };

  const activeTopic =
    PHILOSOPHY_TOPICS.find((t) => t.id === activeTopicId) ||
    PHILOSOPHY_TOPICS[0];
  const nextTopic =
    PHILOSOPHY_TOPICS.find((t) => t.id === activeTopic.nextTopicId) ||
    PHILOSOPHY_TOPICS[0];

  const activeVerse =
    GITA_VERSES.find((v) => v.id === activeVerseId) || GITA_VERSES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          Spiritual Knowledge Centre
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          Bhagavad Gita Wisdom &amp; Timeless Vedic Philosophy
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Structured learning guides for curious beginners, students, and
          seekers—presenting authentic Sanskrit shlokas, Devanagari text,
          transliteration, English &amp; Marathi translations, and everyday
          application.
        </p>
      </header>

      <SacredOrnament />

      {/* 8-Topic Knowledge Centre Reader */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Topic Index */}
        <aside className="lg:col-span-4 space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--text-secondary)] px-1 pb-1">
            Study Topics (01 – 08)
          </p>
          <div className="space-y-2">
            {PHILOSOPHY_TOPICS.map((topic) => {
              const selected = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    selected
                      ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`tabular-nums text-xs font-semibold mt-0.5 ${
                        selected
                          ? 'text-[var(--accent-saffron)]'
                          : 'text-[var(--accent-gold)]'
                      }`}
                    >
                      {topic.number}
                    </span>
                    <span
                      className={`font-serif text-lg font-semibold ${
                        selected
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {topic.question}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)] shrink-0 mt-1">
                    {topic.verseRef.replace('Bhagavad Gita ', 'BG ')}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Topic Reading Canvas */}
        <article className="lg:col-span-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 space-y-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[var(--border-subtle)] pb-6">
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="tabular-nums text-xs font-semibold tracking-widest text-[var(--accent-saffron)]">
                  TOPIC {activeTopic.number} OF 08
                </span>
                <span className="text-xs font-semibold text-[var(--accent-gold)]">
                  {activeTopic.verseRef}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                {activeTopic.question}
              </h2>
              <p className="text-base text-[var(--accent-blue)] font-medium">
                {activeTopic.summary}
              </p>
            </div>

            {activeTopic.image && (
              <figure className="md:w-48 shrink-0 space-y-1.5">
                <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 h-52 md:h-48">
                  <ResilientImage
                    src={activeTopic.image}
                    alt={activeTopic.imageAlt || activeTopic.question}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {activeTopic.imageCaption && (
                  <figcaption className="text-[11px] text-[var(--text-secondary)] text-center leading-snug">
                    {activeTopic.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>

          {/* Original Sanskrit Shloka Card */}
          <div className="rounded-xl border border-[var(--accent-gold)]/35 bg-[var(--bg-elevated)]/65 p-5 sm:p-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--accent-maroon)]">
              Authentic Scriptural Reference · {activeTopic.verseRef}
            </p>
            <blockquote className="font-devanagari text-xl sm:text-2xl text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
              {activeTopic.sanskrit}
            </blockquote>
            <p className="text-xs sm:text-sm italic text-[var(--text-secondary)] whitespace-pre-line">
              {activeTopic.transliteration}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-blue)]">
                  English Translation
                </p>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  “{activeTopic.englishTranslation}”
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-saffron)]">
                  मराठी अर्थ (Marathi Meaning)
                </p>
                <p className="font-devanagari text-sm text-[var(--text-primary)] leading-relaxed">
                  “{activeTopic.marathiTranslation}”
                </p>
              </div>
            </div>
          </div>

          {/* Clear Explanation */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              Simple Explanation
            </h3>
            {activeTopic.explanation.map((para, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] text-[var(--text-primary)] leading-[1.78]"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Practical Everyday Application */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[var(--accent-saffron)]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Practical Everyday Application</span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {activeTopic.practicalApplication}
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[var(--text-secondary)]">
              Continue reading:
            </span>
            <button
              type="button"
              onClick={() => setActiveTopicId(nextTopic.id)}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--accent-saffron)] hover:text-white text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>
                {nextTopic.number}. {nextTopic.question}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* Selected Verses Explorer + Concise Chaitanya Bhagavata Attribution */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Selected Gita Verses</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {GITA_VERSES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveVerseId(v.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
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

          <div className="space-y-4 pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
              {activeVerse.theme}
            </p>
            <blockquote className="font-devanagari text-2xl text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
              {activeVerse.sanskrit}
            </blockquote>
            <p className="text-sm italic text-[var(--text-secondary)] whitespace-pre-line">
              {activeVerse.transliteration}
            </p>
            <p className="font-serif text-2xl text-[var(--text-primary)] leading-snug">
              “{activeVerse.englishTranslation}”
            </p>
            <p className="font-devanagari text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent-gold)]/60 pl-3">
              {activeVerse.marathiTranslation}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-4">
              {activeVerse.reflection}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <ResilientImage
              src={TEMPLE_INFO.prabhupadaImage}
              alt="Authentic archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada"
              className="w-full h-64 object-cover object-top"
            />
            <figcaption className="p-5 space-y-1">
              <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                {TEMPLE_INFO.founder}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Translator and author of Bhagavad Gita As It Is · Authentic archival portrait.
              </p>
            </figcaption>
          </figure>

          {/* Concise Sri Chaitanya Bhagavata Verse + Clear Author/Speaker Attribution */}
          <div className="rounded-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-elevated)]/70 p-6 space-y-2.5 flex-1">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[var(--accent-maroon)]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{KONKAN_VERSE.source}</span>
            </div>
            <p className="font-devanagari text-xl text-[var(--text-primary)] leading-relaxed">
              {KONKAN_VERSE.devanagari}
            </p>
            <p className="text-xs italic text-[var(--text-secondary)]">
              {KONKAN_VERSE.translit}
            </p>
            <p className="text-sm text-[var(--text-primary)]">
              {KONKAN_VERSE.shortMeaning}
            </p>
            <p className="text-xs font-medium text-[var(--accent-blue)] pt-1 border-t border-[var(--border-subtle)]">
              {KONKAN_VERSE.attribution}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
