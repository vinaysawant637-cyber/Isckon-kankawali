import { Calendar } from 'lucide-react';
import {
  FESTIVALS_CALENDAR,
  MEDIA_ITEMS,
  SUNDAY_TIMELINE,
  t,
  TEMPLE_INFO,
  type Language,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface SundayFeastViewProps {
  lang: Language;
}

export function SundayFeastView({ lang }: SundayFeastViewProps) {

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10 sm:space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-3 sm:space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr'
            ? 'साप्ताहिक सत्संग व रविवार उत्सव'
            : 'Weekly Gatherings & Sunday Feast'}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'केवळ उत्सव नव्हे—भक्ती, स्नेह आणि सेवेचा आनंददायी अनुभव.'
            : 'More Than a Gathering. An Experience of Bhakti, Community and Seva.'}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? '१९६६ मध्ये श्रील प्रभुपादांनी दर रविवारी नामसंकीर्तन, गीता चिंतन आणि सात्त्विक महाप्रसादाने सर्वांचे स्वागत करण्याची परंपरा सुरू केली. कणकवलीच्या साप्ताहिक सभेची अचूक वेळ जाणून घेण्यासाठी '
            : 'In 1966, Srila Prabhupada began welcoming neighbors each Sunday with joyful chanting, Bhagavad Gita conversation, and a warm vegetarian feast. To confirm Kankavli’s exact Sunday gathering timing before arriving, call '}
          <a
            href={TEMPLE_INFO.phoneHref}
            className="font-semibold text-[var(--accent-blue-text)] hover:underline tabular-nums inline-flex items-center min-h-[44px]"
          >
            {TEMPLE_INFO.phoneDisplay}
          </a>
          .
        </p>
      </header>

      <SacredOrnament />

      {/* Timeline + Visuals */}
      <section className="space-y-5 sm:space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
          {lang === 'mr'
            ? 'साप्ताहिक कार्यक्रमाचा क्रम'
            : 'Flow of the Weekly Gathering'}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-3 sm:gap-3.5">
            {SUNDAY_TIMELINE.map((item) => (
              <div
                key={item.step}
                className="flex-1 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors bg-[var(--bg-surface)] p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4"
              >
                <span className="tabular-nums shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-xs font-semibold text-[var(--accent-saffron-text)]">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-snug">
                    {t(item.title, lang)}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                    {t(item.detail, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shrink-0">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-52 overflow-hidden bg-[var(--bg-elevated)]">
                <ResilientImage
                  src={TEMPLE_INFO.images.prasadam}
                  width={TEMPLE_INFO.images.prasadamWidth}
                  height={TEMPLE_INFO.images.prasadamHeight}
                  alt={t(MEDIA_ITEMS[5].imageAlt, lang)}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-5 space-y-1.5">
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-snug">
                  {lang === 'mr'
                    ? 'शुद्ध शाकाहारी महाप्रसाद'
                    : 'Honored Pure Vegetarian Prasadam'}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'mr'
                    ? 'कांदा व लसणाशिवाय ताजा बनवलेला आणि श्रीकृष्णांना अर्पण केलेला प्रसाद सर्व पाहुण्यांना स्नेहाने वाढला जातो.'
                    : 'Prepared fresh without onion or garlic and offered first in gratitude to Sri Krishna before being served warmly to every guest.'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:flex-1 flex flex-col min-h-[210px]">
              <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 overflow-hidden bg-[var(--bg-elevated)]">
                <ResilientImage
                  src={TEMPLE_INFO.images.kirtan}
                  width={TEMPLE_INFO.images.kirtanWidth}
                  height={TEMPLE_INFO.images.kirtanHeight}
                  alt={t(MEDIA_ITEMS[4].imageAlt, lang)}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Major Vaishnava Festivals Calendar */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold-text)]">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'mr'
                ? 'वार्षिक वैष्णव उत्सव'
                : 'Annual Vaishnava Celebrations'}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'मंदिरात साजरे होणारे प्रमुख सण'
              : 'Sacred Festivals Observed'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {FESTIVALS_CALENDAR.map((fest) => (
            <article
              key={fest.id}
              className="rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors bg-[var(--bg-surface)] p-5 sm:p-6 space-y-2.5 sm:space-y-3"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--accent-saffron-text)]">
                  {t(fest.season, lang)}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {t(fest.name, lang)}
                </h3>
                <p className="text-xs font-semibold text-[var(--accent-gold-text)]">
                  {t(fest.lunarTiming, lang)} · {t(fest.observance, lang)}
                </p>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {t(fest.description, lang)}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
