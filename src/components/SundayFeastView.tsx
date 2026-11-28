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

const VOLUNTEER_ROLES = [
  {
    id: 'welcome',
    label: {
      en: 'Welcoming first-time guests',
      mr: 'प्रथम येणाऱ्या पाहुण्यांचे स्वागत',
    },
  },
  {
    id: 'prasadam',
    label: {
      en: 'Prasadam preparation & serving',
      mr: 'प्रसाद तयारी व वाढप सेवा',
    },
  },
  {
    id: 'kirtan',
    label: {
      en: 'Hall setup & kirtan support',
      mr: 'सभागृह व्यवस्था व कीर्तन सहाय्य',
    },
  },
  {
    id: 'books',
    label: {
      en: 'Bhagavad Gita book table',
      mr: 'भगवद्गीता ग्रंथ वितरण कक्ष',
    },
  },
];

export function SundayFeastView({ lang }: SundayFeastViewProps) {
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['welcome']);
  const [guestName, setGuestName] = useState('');

  const toggleRole = (id: string) => {
    setSelectedRoles((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id],
    );
  };

  const selectedLabels = VOLUNTEER_ROLES.filter((r) =>
    selectedRoles.includes(r.id),
  ).map((r) => t(r.label, lang));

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
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr'
            ? 'साप्ताहिक सत्संग व रविवार उत्सव'
            : 'Weekly Gatherings & Sunday Feast'}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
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
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)] pb-2">
            {lang === 'mr'
              ? 'साप्ताहिक कार्यक्रमाचा क्रम'
              : 'Flow of the Weekly Gathering'}
          </h2>
          <div className="space-y-4">
            {SUNDAY_TIMELINE.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 flex items-start gap-4"
              >
                <span className="tabular-nums shrink-0 w-10 h-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-xs font-semibold text-[var(--accent-saffron-text)]">
                  {item.step}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                    {t(item.title, lang)}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {t(item.detail, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="aspect-[1200/896] overflow-hidden bg-[var(--bg-elevated)]">
              <ResilientImage
                src={TEMPLE_INFO.images.prasadam}
                width={TEMPLE_INFO.images.prasadamWidth}
                height={TEMPLE_INFO.images.prasadamHeight}
                alt={t(MEDIA_ITEMS[5].imageAlt, lang)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2">
              <p className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                {lang === 'mr'
                  ? 'शुद्ध शाकाहारी महाप्रसाद'
                  : 'Honored Pure Vegetarian Prasadam'}
              </p>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {lang === 'mr'
                  ? 'कांदा व लसणाशिवाय ताजा बनवलेला आणि श्रीकृष्णांना अर्पण केलेला प्रसाद सर्व पाहुण्यांना स्नेहाने वाढला जातो.'
                  : 'Prepared fresh without onion or garlic and offered first in gratitude to Sri Krishna before being served warmly to every guest.'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div className="aspect-[1200/896] overflow-hidden bg-[var(--bg-elevated)]">
              <ResilientImage
                src={TEMPLE_INFO.images.kirtan}
                width={TEMPLE_INFO.images.kirtanWidth}
                height={TEMPLE_INFO.images.kirtanHeight}
                alt={t(MEDIA_ITEMS[4].imageAlt, lang)}
                className="w-full h-full object-cover"
              />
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FESTIVALS_CALENDAR.map((fest) => (
            <article
              key={fest.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3"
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

      {/* Volunteer Participation Section — Direct WhatsApp & Call */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue-text)]">
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'mr' ? 'स्वयंसेवा संधी' : 'Volunteer Opportunities'}
            </span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'कणकवली मंदिराच्या सेवेत सहभागी व्हा'
              : 'Serve Alongside the Kankavli Community'}
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {lang === 'mr'
              ? 'पाहुण्यांचे स्वागत असो, पुष्पसेवा असो किंवा महाप्रसाद वितरण—तुमची आवडती सेवा निवडा आणि मंदिर कार्यालयाशी संपर्क साधा.'
              : 'From welcoming first-time visitors and arranging flowers to helping with prasadam distribution, every sincere hand makes the sanctuary warm. Choose areas you enjoy and connect directly with our temple desk.'}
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
                  className={`min-h-[44px] text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center gap-2.5 cursor-pointer ${
                    checked
                      ? 'border-[var(--accent-saffron)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                      checked
                        ? 'bg-[var(--accent-saffron-btn)] border-[var(--accent-saffron-btn)] text-white'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                  </span>
                  <span>{t(role.label, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="volunteer-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
            >
              {lang === 'mr' ? 'तुमचे नाव (ऐच्छिक)' : 'Your Name (Optional)'}
            </label>
            <input
              id="volunteer-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={lang === 'mr' ? 'उदा. रोहन सावंत' : 'e.g., Rohan Sawant'}
              className="w-full min-h-[44px] px-4 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {lang === 'mr' ? 'व्हॉट्सॲपवर जोडा' : 'Connect on WhatsApp'}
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
