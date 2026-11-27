import { useState } from 'react';
import {
  HeartHandshake,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Sparkles,
} from 'lucide-react';
import { SEVA_AREAS, TEMPLE_INFO } from '../data/templeData';
import { SacredOrnament } from './SacredDivider';

const SUGGESTED_AMOUNTS = ['501', '1101', '2101', '5001'];

export function DonateView() {
  const [selectedSevaId, setSelectedSevaId] = useState(SEVA_AREAS[0].id);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState('1101');
  const [donorName, setDonorName] = useState('');
  const [note, setNote] = useState('');

  const activeSeva =
    SEVA_AREAS.find((s) => s.id === selectedSevaId) || SEVA_AREAS[0];

  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hare Krishna!${
      donorName.trim() ? ` My name is ${donorName.trim()}.` : ''
    } I would like to contribute toward ${activeSeva.title} (${
      frequency === 'one-time' ? 'One-Time' : 'Monthly'
    }, reference ₹${amount || 'custom'})${
      note.trim() ? ` — Occasion: ${note.trim()}` : ''
    }. Please share official temple contribution details.`,
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          Support Seva &amp; Community
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          Nurturing Devotion, Sacred Hospitality &amp; Gita Wisdom
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Every sincere offering—whether time, flowers, groceries, or financial
          support coordinated directly with the temple desk—helps sustain daily
          arati, Sunday prasadam, and Bhagavad Gita outreach in Kankavli.
        </p>
      </header>

      {/* Honest Transparency Notice */}
      <div className="rounded-2xl border border-[var(--accent-gold)]/50 bg-[var(--bg-elevated)]/70 p-6 flex items-start gap-4">
        <Info
          className="w-5 h-5 text-[var(--accent-saffron)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1">
          <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            Transparent Seva Coordination
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            For security and authenticity, official bank or UPI details are
            shared directly by temple administration—never guessed or displayed
            unverified. Call or WhatsApp{' '}
            <a
              href={TEMPLE_INFO.phoneHref}
              className="font-medium text-[var(--accent-blue)] hover:underline tabular-nums"
            >
              {TEMPLE_INFO.phoneDisplay}
            </a>{' '}
            or visit Bandhkarwadi in person to coordinate your seva offering.
          </p>
        </div>
      </div>

      <SacredOrnament />

      {/* 4 Seva Areas */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue)]">
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>Areas of Temple Seva</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            How Offerings Serve the Sanctuary
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEVA_AREAS.map((area) => {
            const active = area.id === selectedSevaId;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedSevaId(area.id)}
                className={`text-left rounded-2xl border p-6 space-y-2.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--accent-gold)]/70'
                }`}
              >
                <span className="text-xs font-semibold text-[var(--accent-saffron)]">
                  {active ? 'Selected Seva' : 'Select Seva'}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {area.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {area.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seva Inquiry & Direct Temple Desk */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Seva Coordination</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
              Coordinate Your Seva Offering
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Select your preferred seva area and send an inquiry directly to
              the Bandhkarwadi temple desk via WhatsApp or telephone.
            </p>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Offering Frequency
            </span>
            <div className="inline-flex p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              {(
                [
                  { id: 'one-time', label: 'One-Time' },
                  { id: 'monthly', label: 'Monthly' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFrequency(opt.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    frequency === opt.id
                      ? 'bg-[var(--accent-blue)] text-white'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Reference Amount (INR)
            </span>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(val)}
                  className={`tabular-nums px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    amount === val
                      ? 'bg-[var(--accent-saffron)] text-white border-[var(--accent-saffron)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  ₹{val}
                </button>
              ))}
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-label="Custom amount"
                placeholder="Custom ₹"
                className="tabular-nums w-28 h-9 px-3 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Your Name
              </label>
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Optional"
                className="w-full h-10 px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Occasion / Dedication
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Family birthday"
                className="w-full h-10 px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-6 space-y-5">
          <div className="space-y-2 border-b border-[var(--border-subtle)] pb-4">
            <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-gold)]">
              Selected Seva Summary
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              {activeSeva.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              {frequency === 'one-time' ? 'Single Offering' : 'Monthly Seva'} ·{' '}
              <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                ₹{amount || '-'}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Coordinate via WhatsApp
            </a>
            <a
              href={TEMPLE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[var(--accent-saffron)]" />
              Call {TEMPLE_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Seva Summary
            </button>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
            <MapPin className="w-4 h-4 text-[var(--accent-saffron)] shrink-0 mt-0.5" />
            <span>
              {TEMPLE_INFO.addressLine1}, {TEMPLE_INFO.addressLine2},{' '}
              {TEMPLE_INFO.statePin}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
