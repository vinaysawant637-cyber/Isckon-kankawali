import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import { TEMPLE_INFO } from '../data/templeData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STORAGE_KEY = 'iskcon_kankavli_visit_planner_v2';

interface PlannerState {
  visitorName: string;
  session: 'morning' | 'evening' | 'sunday';
  notes: string;
  checklist: {
    footwear: boolean;
    modest: boolean;
    silentPhone: boolean;
    verifyTiming: boolean;
  };
}

const DEFAULT_PLANNER: PlannerState = {
  visitorName: '',
  session: 'evening',
  notes: '',
  checklist: {
    footwear: true,
    modest: true,
    silentPhone: true,
    verifyTiming: false,
  },
};

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [planner, setPlanner] = useState<PlannerState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved
        ? { ...DEFAULT_PLANNER, ...JSON.parse(saved) }
        : DEFAULT_PLANNER;
    } catch {
      return DEFAULT_PLANNER;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(planner));
    } catch {
      // Ignore storage quota errors
    }
  }, [planner]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Kankavli+Bandhkarwadi+Sindhudurg+416602';

  const sessionText =
    planner.session === 'morning'
      ? `Morning Darshan (${TEMPLE_INFO.morningHours})`
      : planner.session === 'evening'
      ? `Evening Darshan (${TEMPLE_INFO.eveningHours})`
      : 'Weekly / Sunday Satsang';

  const whatsappMessage = encodeURIComponent(
    `Hare Krishna!${
      planner.visitorName.trim() ? ` My name is ${planner.visitorName.trim()}.` : ''
    } I am planning to visit ISKCON Kankavli (${sessionText}).${
      planner.notes.trim() ? ` Inquiry: ${planner.notes.trim()}` : ''
    }`,
  );
  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${whatsappMessage}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact ISKCON Kankavli and Visit Planner"
      className="fixed inset-0 z-50 bg-[#0D121B]/75 backdrop-blur-xs p-4 flex items-center justify-center overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xl space-y-6 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron)]">
              Contact &amp; Visit Planner
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Connect with ISKCON Kankavli
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Direct Phone & Location Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 flex items-start gap-3">
            <Phone className="w-4 h-4 text-[var(--accent-saffron)] shrink-0 mt-1" />
            <div className="space-y-0.5">
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                Temple Phone &amp; WhatsApp
              </p>
              <a
                href={TEMPLE_INFO.phoneHref}
                className="text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-saffron)] tabular-nums block"
              >
                {TEMPLE_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[var(--text-secondary)]">
                Call or message for darshan &amp; satsang timings
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-1" />
            <div className="space-y-0.5">
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                Sanctuary Address
              </p>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {TEMPLE_INFO.addressLine1}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-blue)] hover:text-[var(--accent-saffron)]"
              >
                Open in Google Maps <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Visit Prep & Inquiry Fields */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={planner.visitorName}
                onChange={(e) =>
                  setPlanner((prev) => ({
                    ...prev,
                    visitorName: e.target.value,
                  }))
                }
                placeholder="Guest name"
                className="w-full h-10 px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Planned Session
              </label>
              <select
                value={planner.session}
                onChange={(e) =>
                  setPlanner((prev) => ({
                    ...prev,
                    session: e.target.value as PlannerState['session'],
                  }))
                }
                className="w-full h-10 px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
              >
                <option value="morning">
                  Morning ({TEMPLE_INFO.morningHours})
                </option>
                <option value="evening">
                  Evening ({TEMPLE_INFO.eveningHours})
                </option>
                <option value="sunday">Weekly / Sunday Satsang</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Inquiry or Visit Note
            </label>
            <textarea
              rows={2}
              value={planner.notes}
              onChange={(e) =>
                setPlanner((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="e.g., Asking about Sunday program timings or visiting with family"
              className="w-full p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-saffron)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(
              [
                { key: 'footwear', label: 'Easy-to-remove footwear' },
                { key: 'modest', label: 'Modest, comfortable attire' },
                { key: 'silentPhone', label: 'Phone switched to silent' },
                {
                  key: 'verifyTiming',
                  label: 'Confirm festival timing if visiting on Ekadashi',
                },
              ] as const
            ).map((item) => {
              const checked = planner.checklist[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    setPlanner((prev) => ({
                      ...prev,
                      checklist: {
                        ...prev.checklist,
                        [item.key]: !prev.checklist[item.key],
                      },
                    }))
                  }
                  className="text-left px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs flex items-center gap-2 text-[var(--text-primary)] cursor-pointer"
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
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-xs font-medium transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Message on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-saffron)] text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Checklist
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
