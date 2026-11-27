import { useState } from 'react';
import {
  ArrowRight,
  Bus,
  CameraOff,
  ChevronDown,
  Clock,
  Footprints,
  MapPin,
  Phone,
  Plane,
  Shirt,
  Train,
  VolumeX,
} from 'lucide-react';
import { TEMPLE_INFO, VISIT_FAQS } from '../data/templeData';
import { SacredOrnament } from './SacredDivider';

interface VisitUsViewProps {
  onOpenContactModal: () => void;
}

export function VisitUsView({ onOpenContactModal }: VisitUsViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showMap, setShowMap] = useState(false);
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Kankavli+Bandhkarwadi+Sindhudurg+416602';
  const osmEmbedUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=73.685%2C16.248%2C73.725%2C16.282&layer=mapnik&marker=16.265%2C73.705';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          Visit ISKCON Kankavli
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          Your First Visit, Made Easy.
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          You do not need prior knowledge, special attire, or an appointment to
          walk in. Here is everything helpful to know before arriving at
          Bandhkarwadi, Kankavli.
        </p>
      </header>

      <SacredOrnament />

      {/* Location + Darshan Hours */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue)]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Temple Address &amp; Contact</span>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              {TEMPLE_INFO.name}
            </h2>
            <p className="text-base text-[var(--text-primary)] font-medium">
              {TEMPLE_INFO.addressLine1}
            </p>
            <p className="text-base text-[var(--text-secondary)]">
              {TEMPLE_INFO.addressLine2}, {TEMPLE_INFO.statePin}
            </p>
            <div className="pt-2 flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-[var(--accent-saffron)]" aria-hidden="true" />
              <a
                href={TEMPLE_INFO.phoneHref}
                className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent-saffron)] transition-colors tabular-nums"
              >
                Phone: {TEMPLE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-4 text-sm text-[var(--text-secondary)] leading-relaxed">
            Landmark note: Situated in Bandhkarwadi near School No. 2 in
            Kankavli town. Local auto-rickshaws from Kankavli Railway Station
            and ST Bus Stand know Bandhkarwadi; call{' '}
            <a
              href={TEMPLE_INFO.phoneHref}
              className="font-medium text-[var(--accent-blue)] hover:underline tabular-nums"
            >
              {TEMPLE_INFO.phoneShort}
            </a>{' '}
            if you need arrival guidance.
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-medium transition-colors"
            >
              Open in Google Maps
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {showMap ? 'Hide Town Map' : 'Show Kankavli Map'}
            </button>
            <button
              type="button"
              onClick={onOpenContactModal}
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Open Visit Planner
            </button>
          </div>

          {showMap && (
            <div className="space-y-2 pt-2">
              <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] h-60 bg-[var(--bg-elevated)]">
                <iframe
                  title="Kankavli town orientation map"
                  src={osmEmbedUrl}
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
              <p className="text-[11px] text-[var(--text-secondary)]">
                General Kankavli town area orientation (OpenStreetMap). Follow
                local Bandhkarwadi / School No. 2 landmarks on arrival.
              </p>
            </div>
          )}
        </div>

        {/* Darshan Hours Card */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>Daily Darshan Timings</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Morning &amp; Evening Sanctuary Hours
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-5 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Morning Session
                </p>
                <p className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                  {TEMPLE_INFO.morningHours}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Quiet prayer, morning darshan &amp; reflection
                </p>
              </div>

              <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-5 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Evening Session
                </p>
                <p className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                  {TEMPLE_INFO.eveningHours}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Evening arati, kirtan &amp; devotional atmosphere
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4 leading-relaxed">
            {TEMPLE_INFO.hoursDisclaimer}
          </p>
        </div>
      </section>

      {/* Reaching Kankavli */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold)]">
            Travel Connections
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            Reaching Kankavli in Sindhudurg
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Train className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              By Rail — Kankavli (KKW)
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Kankavli is a major station on the Konkan Railway line connecting
              Mumbai, Pune-area routes, and Goa. Auto-rickshaws are readily
              available outside the station for Bandhkarwadi.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Bus className="w-5 h-5 text-[var(--accent-saffron)]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              By Road — NH 66 &amp; ST Stand
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Located along the Mumbai–Goa Highway (NH 66) corridor with
              frequent MSRTC and regional buses into Kankavli ST Stand. Check
              neighborhood parking locally if arriving by car.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Plane className="w-5 h-5 text-[var(--accent-gold)]" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              By Air — Sindhudurg (Chipi)
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Sindhudurg Airport (Chipi) serves the district, with road taxi
              access via regional highways toward Kankavli town. Confirm local
              taxi availability prior to arrival.
            </p>
          </div>
        </div>
      </section>

      {/* First-Time Etiquette & Accessibility */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-7 sm:p-10 space-y-6">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            Simple Sanctuary Etiquette &amp; Comfort Guide
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Nothing complicated—these thoughtful customs keep the prayer hall
            serene for every visitor.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <Footprints
              className="w-5 h-5 text-[var(--accent-saffron)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              Footwear Outside
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Please remove shoes neatly at the designated area before stepping
              onto the prayer hall floor.
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <Shirt className="w-5 h-5 text-[var(--accent-blue)]" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              Modest Dress
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Clean, modest traditional or neat casual clothing covering
              shoulders and knees is warmly appreciated.
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <VolumeX className="w-5 h-5 text-[var(--accent-gold)]" aria-hidden="true" />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              Phones on Silent
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Kindly silence mobile ringtones inside the temple hall so kirtan
              and prayer remain undisturbed.
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <CameraOff
              className="w-5 h-5 text-[var(--accent-maroon)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              Mindful Photography
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Avoid flash photography or intrusive video during arati; ask
              volunteers locally before photographing altar spaces.
            </p>
          </div>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Accessibility note: Bandhkarwadi center is a neighborhood space;
          seniors or guests needing step-free entry or seating assistance are
          encouraged to verify entrance access locally ahead of arrival.
        </p>
      </section>

      {/* First-Time Visitor FAQs Accordion */}
      <section className="max-w-4xl space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
          Frequently Asked Visitor Questions
        </h2>

        <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
          {VISIT_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[var(--bg-elevated)]/40 transition-colors cursor-pointer"
                >
                  <span className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
