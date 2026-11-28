import { useState } from 'react';
import {
  Check,
  Copy,
  HeartHandshake,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Sparkles,
} from 'lucide-react';
import { SEVA_AREAS, t, TEMPLE_INFO, type Language } from '../data/templeData';
import { SacredOrnament } from './SacredDivider';

interface DonateViewProps {
  lang: Language;
}

const SUGGESTED_AMOUNTS = ['501', '1101', '2101', '5001'];

export function DonateView({ lang }: DonateViewProps) {
  const [selectedSevaId, setSelectedSevaId] = useState(SEVA_AREAS[0].id);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState('1101');
  const [donorName, setDonorName] = useState('');
  const [note, setNote] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const activeSeva =
    SEVA_AREAS.find((s) => s.id === selectedSevaId) || SEVA_AREAS[0];

  const handleCopyUpi = () => {
    if (!TEMPLE_INFO.upiId) return;
    navigator.clipboard?.writeText(TEMPLE_INFO.upiId).then(() => {
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2500);
    });
  };

  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hare Krishna!${
      donorName.trim() ? ` My name is ${donorName.trim()}.` : ''
    } I would like to contribute toward ${activeSeva.title.en} (${
      frequency === 'one-time' ? 'One-Time' : 'Monthly'
    }, reference ₹${amount || 'custom'})${
      note.trim() ? ` — Occasion: ${note.trim()}` : ''
    }. Please share official temple contribution details.`,
  )}`;

  const upiDeepLink = TEMPLE_INFO.upiId
    ? `upi://pay?pa=${encodeURIComponent(
        TEMPLE_INFO.upiId,
      )}&pn=${encodeURIComponent('ISKCON Kankavli')}&am=${encodeURIComponent(
        amount || '1101',
      )}&cu=INR&tn=${encodeURIComponent(activeSeva.title.en)}`
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr' ? 'सेवा आणि समुदाय सहकार्य' : 'Support Seva & Community'}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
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
            {TEMPLE_INFO.upiId
              ? lang === 'mr'
                ? 'अधिकृत UPI आयडी खाली दिला आहे किंवा खात्रीसाठी '
                : 'Verified temple UPI details are shown below, or contact '
              : lang === 'mr'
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEVA_AREAS.map((area) => {
            const active = area.id === selectedSevaId;
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSevaId(area.id)}
                className={`min-h-[48px] text-left rounded-2xl border p-6 space-y-2.5 transition-colors cursor-pointer ${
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
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {t(area.title, lang)}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {t(area.description, lang)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seva Inquiry & Direct Temple Desk */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'mr' ? 'सेवा समन्वय' : 'Seva Coordination'}</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr'
                ? 'तुमच्या सेवेचे नियोजन करा'
                : 'Coordinate Your Seva Offering'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'आवडती सेवा व रक्कम निवडा आणि व्हॉट्सॲप किंवा फोनद्वारे थेट मंदिर कार्यालयाशी संपर्क साधा.'
                : 'Select your preferred seva area and send an inquiry directly to the Bandhkarwadi temple desk via WhatsApp or telephone.'}
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {lang === 'mr' ? 'सेवेचा कालावधी' : 'Offering Frequency'}
            </span>
            <div className="inline-flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] gap-1">
              {(
                [
                  { id: 'one-time', label: { en: 'One-Time', mr: 'एकदा' } },
                  { id: 'monthly', label: { en: 'Monthly', mr: 'मासिक' } },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={frequency === opt.id}
                  onClick={() => setFrequency(opt.id)}
                  className={`min-h-[44px] px-5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    frequency === opt.id
                      ? 'bg-[var(--accent-blue)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t(opt.label, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="donate-custom-amount"
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              {lang === 'mr' ? 'संदर्भ रक्कम (रुपये)' : 'Reference Amount (INR)'}
            </label>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={amount === val}
                  onClick={() => setAmount(val)}
                  className={`tabular-nums min-h-[44px] px-4 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    amount === val
                      ? 'bg-[var(--accent-saffron-btn)] text-white border-[var(--accent-saffron-btn)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  ₹{val}
                </button>
              ))}
              <input
                id="donate-custom-amount"
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={lang === 'mr' ? 'इतर ₹' : 'Custom ₹'}
                className="tabular-nums w-32 min-h-[44px] px-3.5 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="donor-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {lang === 'mr' ? 'तुमचे नाव' : 'Your Name'}
              </label>
              <input
                id="donor-name"
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder={lang === 'mr' ? 'ऐच्छिक' : 'Optional'}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="donor-occasion"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {lang === 'mr' ? 'निमित्त / संकल्प' : 'Occasion / Dedication'}
              </label>
              <input
                id="donor-occasion"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  lang === 'mr' ? 'उदा. वाढदिवस / स्मरणार्थ' : 'e.g., Family birthday'
                }
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-6 space-y-5">
          <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
            <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-gold-text)]">
              {lang === 'mr' ? 'निवडलेल्या सेवेचा गोषवारा' : 'Selected Seva Summary'}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              {t(activeSeva.title, lang)}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {frequency === 'one-time'
                ? lang === 'mr'
                  ? 'एकदा सेवा'
                  : 'Single Offering'
                : lang === 'mr'
                ? 'मासिक सेवा'
                : 'Monthly Seva'}{' '}
              ·{' '}
              <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                ₹{amount || '-'}
              </span>
            </p>
          </div>

          {TEMPLE_INFO.upiId && upiDeepLink ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                UPI ID: <span className="text-[var(--text-primary)]">{TEMPLE_INFO.upiId}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={upiDeepLink}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-full bg-[var(--accent-saffron-btn)] text-white text-xs font-semibold"
                >
                  {lang === 'mr' ? 'UPI ॲप उघडा' : 'Pay via UPI App'}
                </a>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  {copiedUpi ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copiedUpi
                    ? lang === 'mr'
                      ? 'कॉपी झाले'
                      : 'Copied'
                    : lang === 'mr'
                    ? 'UPI कॉपी करा'
                    : 'Copy UPI ID'}
                </button>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {lang === 'mr'
                ? 'व्हॉट्सॲपद्वारे तपशील मिळवा'
                : 'Coordinate via WhatsApp'}
            </a>
            <a
              href={TEMPLE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-semibold text-[var(--text-primary)] transition-colors tabular-nums"
            >
              <Phone
                className="w-4 h-4 text-[var(--accent-saffron-text)]"
                aria-hidden="true"
              />
              {lang === 'mr' ? 'कॉल करा: ' : 'Call '}
              {TEMPLE_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              {lang === 'mr' ? 'सेवा गोषवारा प्रिंट करा' : 'Print Seva Summary'}
            </button>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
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
      </section>
    </div>
  );
}
