import { ArrowRight, BookOpen, Heart, Sparkles } from 'lucide-react';
import { ABOUT_SECTIONS, TEMPLE_INFO, type PageId } from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Page Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          About ISKCON Kankavli
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          A Peaceful Doorway into Krishna Consciousness in Sindhudurg
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Rooted in the Gaudiya Vaishnava tradition established globally by His
          Divine Grace A.C. Bhaktivedanta Swami Prabhupada, our Bandhkarwadi
          center welcomes seekers, students, families, and Konkan travelers with
          humility and warmth.
        </p>
      </header>

      <SacredOrnament />

      {/* Editorial Feature + Authentic Portrait */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <ResilientImage
              src={TEMPLE_INFO.prabhupadaImage}
              alt="Authentic archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada"
              className="w-full h-96 object-cover object-top"
            />
            <figcaption className="p-6 space-y-2">
              <p className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                {TEMPLE_INFO.founder}
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Founder-Acharya of the International Society for Krishna
                Consciousness (ISKCON), established in 1966.
              </p>
              <p className="text-[11px] text-[var(--accent-gold)] font-medium border-t border-[var(--border-subtle)] pt-2">
                Authentic archival portrait photograph.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {ABOUT_SECTIONS.map((section, idx) => (
            <article
              key={section.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-3"
            >
              <span className="tabular-nums text-xs font-semibold text-[var(--accent-gold)]">
                0{idx + 1}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Core Practice Pillars */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-7 sm:p-10 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            How Bhakti Connects to Everyday Life
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Whether you spend ten minutes in morning prayer or join a Sunday
            gathering, three gentle practices nourish inner steadiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2.5">
            <Sparkles
              className="w-5 h-5 text-[var(--accent-saffron)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Mantra &amp; Kirtan
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Anchoring the mind in the Hare Krishna Maha-mantra softens daily
              restlessness and awakens quiet gratitude.
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2.5">
            <BookOpen
              className="w-5 h-5 text-[var(--accent-blue)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Thoughtful Study
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Reading Bhagavad Gita As It Is offers clear perspective on duties,
              relationships, and emotional steadiness.
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-2.5">
            <Heart
              className="w-5 h-5 text-[var(--accent-maroon)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              Sattvic Hospitality
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Pure vegetarian prasadam prepared with care reminds us that food
              offered with love nourishes both body and community.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('visit')}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Plan Your Visit to Bandhkarwadi
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('philosophy')}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            Explore Philosophy Centre
          </button>
        </div>
      </section>
    </div>
  );
}
