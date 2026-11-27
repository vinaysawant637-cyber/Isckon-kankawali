import { useState } from 'react';
import {
  Calendar,
  Check,
  HeartHandshake,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  FESTIVALS_CALENDAR,
  SUNDAY_TIMELINE,
  TEMPLE_INFO,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

const VOLUNTEER_ROLES = [
  { id: 'welcome', label: 'Welcoming first-time guests' },
  { id: 'prasadam', label: 'Prasadam preparation & serving' },
  { id: 'kirtan', label: 'Hall setup & kirtan support' },
  { id: 'books', label: 'Bhagavad Gita book table' },
];

export function SundayFeastView() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['welcome']);
  const [guestName, setGuestName] = useState('');

  const toggleRole = (id: string) => {
    setSelectedRoles((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id],
    );
  };

  const selectedLabels = VOLUNTEER_ROLES.filter((r) =>
    selectedRoles.includes(r.id),
  ).map((r) => r.label);

  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hare Krishna!${
      guestName.trim() ? ` My name is ${guestName.trim()}.` : ''
    } I would love to volunteer during weekly gatherings at ISKCON Kankavli (${
      selectedLabels.join(', ') || 'General Seva'
    }).`,
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          Weekly Gatherings &amp; Sunday Feast
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          More Than a Gathering. An Experience of Bhakti, Community and Seva.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          In 1966, Srila Prabhupada began welcoming neighbors each Sunday with
          joyful chanting, Bhagavad Gita conversation, and a warm vegetarian
          feast. To confirm Kankavli’s exact Sunday gathering timing before
          arriving, call{' '}
          <a
            href={TEMPLE_INFO.phoneHref}
            className="font-medium text-[var(--accent-blue)] hover:underline tabular-nums"
          >
            {TEMPLE_INFO.phoneDisplay}
          </a>
          .
        </p>
      </header>

      <SacredOrnament />

      {/* Timeline + Visuals */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] pb-2">
            Flow of the Weekly Gathering
          </h2>
          <div className="space-y-4">
            {SUNDAY_TIMELINE.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex items-start gap-4"
              >
                <span className="tabular-nums shrink-0 w-9 h-9 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-xs font-semibold text-[var(--accent-saffron)]">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <ResilientImage
              src={TEMPLE_INFO.images.prasadam}
              alt="Illustrative pure vegetarian temple prasadam shared after kirtan"
              className="w-full h-64 object-cover"
            />
            <div className="p-6 space-y-2">
              <p className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                Honored Pure Vegetarian Prasadam
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Prepared fresh without onion or garlic and offered first in
                gratitude to Sri Krishna before being served warmly to every
                guest.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <ResilientImage
              src={TEMPLE_INFO.images.kirtan}
              alt="Illustrative congregational kirtan with harmonium and mridanga"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Major Vaishnava Festivals Calendar */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold)]">
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Annual Vaishnava Celebrations</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            Sacred Festivals Observed
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FESTIVALS_CALENDAR.map((fest) => (
            <article
              key={fest.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3"
            >
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[var(--accent-saffron)]">
                  {fest.season}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {fest.name}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-gold)]">
                  {fest.lunarTiming} · {fest.observance}
                </p>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {fest.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Volunteer Participation Section — Direct WhatsApp & Call */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue)]">
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>Volunteer Opportunities</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            Serve Alongside the Kankavli Community
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            From welcoming first-time visitors and arranging flowers to helping
            with prasadam distribution, every sincere hand makes the sanctuary
            warm. Choose areas you enjoy and connect directly with our temple
            desk.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {VOLUNTEER_ROLES.map((role) => {
              const checked = selectedRoles.includes(role.id);
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => toggleRole(role.id)}
                  aria-pressed={checked}
                  className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center gap-2.5 cursor-pointer ${
                    checked
                      ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-medium'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                      checked
                        ? 'bg-[var(--accent-saffron)] border-[var(--accent-saffron)] text-white'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <span>{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g., Rohan Sawant"
              className="w-full h-11 px-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Connect on WhatsApp
            </a>
            <a
              href={TEMPLE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[var(--accent-saffron)]" />
              Call {TEMPLE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
