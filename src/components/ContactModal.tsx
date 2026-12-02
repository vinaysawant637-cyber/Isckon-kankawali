import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import { t, TEMPLE_INFO, type Language } from '../data/templeData';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';

interface ContactModalProps {
  lang: Language;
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

export function ContactModal({ lang, isOpen, onClose }: ContactModalProps) {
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

  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(isOpen, onClose, dialogRef);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(planner));
    } catch {
      // Ignore storage quota errors
    }
  }, [planner]);

  if (!isOpen) return null;

  const sessionText =
    planner.session === 'morning'
      ? `Morning Darshan (${TEMPLE_INFO.morningHours.en})`
      : planner.session === 'evening'
      ? `Evening Darshan (${TEMPLE_INFO.eveningHours.en})`
      : 'Weekly / Sunday Satsang';

  const whatsappMessage = encodeURIComponent(
    `Hare Krishna!${
      planner.visitorName.trim() ? ` My name is ${planner.visitorName.trim()}.` : ''
    } I am planning to visit ISKCON Kankavli (${sessionText}).${
      planner.notes.trim() ? ` Inquiry: ${planner.notes.trim()}` : ''
    }`,
  );
  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${whatsappMessage}`;

  const checklistItems = [
    {
      key: 'footwear' as const,
      label:
        lang === 'mr'
          ? 'बाहेर काढण्यास सोप्या चपला'
          : 'Easy-to-remove footwear',
    },
    {
      key: 'modest' as const,
      label:
        lang === 'mr'
          ? 'स्वच्छ आणि साधी वेशभूषा'
          : 'Modest, comfortable attire',
    },
    {
      key: 'silentPhone' as const,
      label:
        lang === 'mr'
          ? 'सभागृहात मोबाईल सायलेंट ठेवा'
          : 'Phone switched to silent',
    },
    {
      key: 'verifyTiming' as const,
      label:
        lang === 'mr'
          ? 'एकादशी/उत्सवाची वेळ तपासून घ्या'
          : 'Confirm festival timing if visiting on Ekadashi',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D121B]/75 backdrop-blur-xs p-0 sm:p-4 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        tabIndex={-1}
        className="w-full max-w-2xl max-h-[92dvh] rounded-t-3xl sm:rounded-2xl border-t sm:border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl flex flex-col overflow-hidden outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0">
          <span
            aria-hidden="true"
            className="w-10 h-1.5 rounded-full bg-[var(--border-subtle)]"
          />
        </div>

        {/* Sticky Sheet Header */}
        <div className="px-5 sm:px-8 pt-3 sm:pt-7 pb-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
              {lang === 'mr'
                ? 'संपर्क आणि भेट नियोजक'
                : 'Contact & Visit Planner'}
            </p>
            <h2
              id="contact-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-tight"
            >
              {lang === 'mr'
                ? 'इस्कॉन कणकवलीशी संपर्क साधा'
                : 'Connect with ISKCON Kankavli'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'mr' ? 'डायलॉग बंद करा' : 'Close modal'}
            className="w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 py-5 space-y-5">
          {/* Direct Phone & Location Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 flex items-start gap-3">
              <Phone
                className="w-4 h-4 text-[var(--accent-saffron-text)] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                  {lang === 'mr' ? 'मंदिर फोन आणि व्हॉट्सॲप' : 'Temple Phone & WhatsApp'}
                </p>
                <a
                  href={TEMPLE_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-saffron-text)] tabular-nums"
                >
                  {TEMPLE_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-[var(--text-secondary)]">
                  {lang === 'mr'
                    ? 'दर्शन व सत्संग वेळेसाठी संपर्क साधा'
                    : 'Call or message for darshan & satsang timings'}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-[var(--accent-blue-text)] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-secondary)]">
                  {lang === 'mr' ? 'मंदिर पत्ता' : 'Sanctuary Address'}
                </p>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {t(TEMPLE_INFO.addressLine1, lang)}
                </p>
                <a
                  href={TEMPLE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue-text)] hover:text-[var(--accent-saffron-text)]"
                >
                  {lang === 'mr' ? 'गुगल मॅप्सवर पहा' : 'Open in Google Maps'}{' '}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Visit Prep & Inquiry Fields */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="planner-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  {lang === 'mr' ? 'तुमचे नाव (ऐच्छिक)' : 'Your Name (Optional)'}
                </label>
                <input
                  id="planner-name"
                  type="text"
                  value={planner.visitorName}
                  onChange={(e) =>
                    setPlanner((prev) => ({
                      ...prev,
                      visitorName: e.target.value,
                    }))
                  }
                  placeholder={lang === 'mr' ? 'पाहुण्याचे नाव' : 'Guest name'}
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="planner-session"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  {lang === 'mr' ? 'नियोजित वेळ' : 'Planned Session'}
                </label>
                <select
                  id="planner-session"
                  value={planner.session}
                  onChange={(e) =>
                    setPlanner((prev) => ({
                      ...prev,
                      session: e.target.value as PlannerState['session'],
                    }))
                  }
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
                >
                  <option value="morning">
                    {lang === 'mr'
                      ? `सकाळ (${TEMPLE_INFO.morningHours.mr})`
                      : `Morning (${TEMPLE_INFO.morningHours.en})`}
                  </option>
                  <option value="evening">
                    {lang === 'mr'
                      ? `सायंकाळ (${TEMPLE_INFO.eveningHours.mr})`
                      : `Evening (${TEMPLE_INFO.eveningHours.en})`}
                  </option>
                  <option value="sunday">
                    {lang === 'mr'
                      ? 'साप्ताहिक / रविवार सत्संग'
                      : 'Weekly / Sunday Satsang'}
                  </option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="planner-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {lang === 'mr' ? 'चौकशी किंवा नोंद' : 'Inquiry or Visit Note'}
              </label>
              <textarea
                id="planner-notes"
                rows={2}
                value={planner.notes}
                onChange={(e) =>
                  setPlanner((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder={
                  lang === 'mr'
                    ? 'उदा. रविवार सत्संगाची वेळ किंवा कुटुंबासह भेट'
                    : 'e.g., Asking about Sunday program timings or visiting with family'
                }
                className="w-full p-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {checklistItems.map((item) => {
                const checked = planner.checklist[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={checked}
                    onClick={() =>
                      setPlanner((prev) => ({
                        ...prev,
                        checklist: {
                          ...prev.checklist,
                          [item.key]: !prev.checklist[item.key],
                        },
                      }))
                    }
                    className="min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs flex items-center gap-2.5 text-[var(--text-primary)] cursor-pointer"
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
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Sheet Action Footer */}
        <div className="px-5 sm:px-8 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] sm:pb-6 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'mr' ? 'व्हॉट्सॲप संदेश' : 'Message on WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-saffron)] text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'mr' ? 'प्रिंट' : 'Print Checklist'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto min-h-[44px] px-5 rounded-full bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {lang === 'mr' ? 'पूर्ण' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
}
