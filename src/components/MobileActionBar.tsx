import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { t, TEMPLE_INFO, UI_COPY, type Language } from '../data/templeData';

interface MobileActionBarProps {
  lang: Language;
}

export function MobileActionBar({ lang }: MobileActionBarProps) {
  return (
    <nav
      aria-label={
        lang === 'mr' ? 'त्वरित संपर्क साधने' : 'Quick Temple Contact Actions'
      }
      className="mobile-action-bar md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-[0_-8px_28px_-12px_rgba(10,14,23,0.28)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={TEMPLE_INFO.phoneHref}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-xs font-semibold px-2.5 whitespace-nowrap transition-transform active:scale-[0.98]"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_COPY.mobileBar.call, lang)}</span>
        </a>

        <a
          href={`${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
            lang === 'mr'
              ? 'हरे कृष्ण! मला इस्कॉन कणकवली मंदिराबाबत माहिती हवी आहे.'
              : 'Hare Krishna! I would like to connect with ISKCON Kankavli.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0E7458] hover:bg-[#0B5C46] text-white text-xs font-semibold px-2.5 whitespace-nowrap transition-transform active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_COPY.mobileBar.whatsapp, lang)}</span>
        </a>

        <a
          href={TEMPLE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-saffron)] text-xs font-semibold px-2.5 whitespace-nowrap transition-transform active:scale-[0.98]"
        >
          <MapPin className="w-4 h-4 shrink-0 text-[var(--accent-saffron-text)]" aria-hidden="true" />
          <span>{t(UI_COPY.mobileBar.directions, lang)}</span>
        </a>
      </div>
    </nav>
  );
}
