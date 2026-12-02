import { useState } from 'react';
import {
  HeartHandshake,
  Info,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SEVA_AREAS, t, TEMPLE_INFO, type Language } from '../data/templeData';
import { SacredOrnament } from './SacredDivider';

interface DonateViewProps {
  lang: Language;
}

export function DonateView({ lang }: DonateViewProps) {
  const [selectedSevaId, setSelectedSevaId] = useState(SEVA_AREAS[0].id);

  const activeSeva =
    SEVA_AREAS.find((s) => s.id === selectedSevaId) || SEVA_AREAS[0];

  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hare Krishna! I would like to contribute toward ${activeSeva.title.en}. Please share official temple contribution details.`,
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10 sm:space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-3 sm:space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr' ? 'सेवा आणि समुदाय सहकार्य' : 'Support Seva & Community'}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'भक्ती, अन्नदान आणि श्रीमद्भगवद्गीता प्रचारात सहभागी व्हा'
            : 'Nurturing Devotion, Sacred Hospitality & Gita Wisdom'}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'वेळ, फुले, धान्य किंवा थेट मंदिर कार्यालयामार्फत दिलेले आर्थिक योगदान कणकवलीतील दैनंदिन आरती, रविवारचा प्रसाद आणि गीता सेवेला बळ देते.'
            : 'Every sincere offering—whether time, flowers, groceries, or financial support coordinated directly with the temple desk—helps sustain daily arati, Sunday prasadam, and Bhagavad Gita outreach in Kankavli.'}
        </p>
      </header>

      {/* Honest Transparency Notice */}
      <div className="rounded-2xl border border-[var(--accent-gold)]/55 bg-[var(--bg-elevated)]/70 p-6 flex items-start gap-4">
        <Info
          className="w-5 h-5 text-[var(--accent-saffron-text)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1.5">
          <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr' ? 'पारदर्शक सेवा समन्वय' : 'Transparent Seva Coordination'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {lang === 'mr'
              ? 'अधिकृत बँक किंवा UPI तपशील सुरक्षिततेसाठी केवळ मंदिर प्रशासनाकडून थेट दिले जातात. '
              : 'For security and authenticity, official bank or UPI details are shared directly by temple administration—never guessed or displayed unverified. Call or WhatsApp '}
            <a
              href={TEMPLE_INFO.phoneHref}
              className="font-semibold text-[var(--accent-blue-text)] hover:underline tabular-nums inline-flex items-center min-h-[44px]"
            >
              {TEMPLE_INFO.phoneDisplay}
            </a>{' '}
            {lang === 'mr'
              ? 'वर संपर्क साधा किंवा बांधकरवाडी केंद्रात प्रत्यक्ष भेट द्या.'
              : 'or visit Bandhkarwadi in person to coordinate your seva offering.'}
          </p>
        </div>
      </div>

      <SacredOrnament />

      {/* 4 Seva Areas */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue-text)]">
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'mr' ? 'मंदिर सेवेचे प्रकार' : 'Areas of Temple Seva'}</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'तुमचे समर्पण कोठे वापरले जाते'
              : 'How Offerings Serve the Sanctuary'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SEVA_AREAS.map((area) => {
            const active = area.id === selectedSevaId;
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSevaId(area.id)}
                className={`min-h-[48px] text-left rounded-2xl border p-4 sm:p-6 space-y-2 transition-colors cursor-pointer active:scale-[0.99] ${
                  active
                    ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--accent-gold)]'
                }`}
              >
                <span className="text-xs font-semibold text-[var(--accent-saffron-text)]">
                  {active
                    ? lang === 'mr'
                      ? 'निवडलेली सेवा'
                      : 'Selected Seva'
                    : lang === 'mr'
                    ? 'सेवा निवडा'
                    : 'Select Seva'}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  {t(area.title, lang)}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {t(area.description, lang)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Direct Temple Desk Contact Strip */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
              {t(activeSeva.title, lang)}
            </p>
            <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              <MapPin
                className="w-4 h-4 text-[var(--accent-saffron-text)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                {t(TEMPLE_INFO.addressLine1, lang)}, {t(TEMPLE_INFO.addressLine2, lang)},{' '}
                {t(TEMPLE_INFO.statePin, lang)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {lang === 'mr'
                ? 'व्हॉट्सॲपद्वारे संपर्क साधा'
                : 'Contact via WhatsApp'}
            </a>
            <a
              href={TEMPLE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-saffron)] text-sm font-semibold text-[var(--text-primary)] transition-colors tabular-nums"
            >
              <Phone
                className="w-4 h-4 text-[var(--accent-saffron-text)]"
                aria-hidden="true"
              />
              {lang === 'mr' ? 'कॉल करा: ' : 'Call '}
              {TEMPLE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
