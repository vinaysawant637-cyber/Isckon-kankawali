import { Instagram, MapPin, Youtube } from 'lucide-react';
import {
  PAGE_LABELS,
  t,
  TEMPLE_INFO,
  type Language,
  type PageId,
} from '../data/templeData';

interface ContactFooterProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenContactModal: () => void;
}

const FOOTER_PAGES: PageId[] = [
  'about',
  'visit',
  'sunday',
  'philosophy',
  'media',
  'donate',
];

export function ContactFooter({
  lang,
  onNavigate,
  onOpenContactModal,
}: ContactFooterProps) {
  const whatsappUrl = `${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
    lang === 'mr'
      ? 'हरे कृष्ण! मला इस्कॉन कणकवली मंदिराबाबत माहिती हवी आहे.'
      : 'Hare Krishna! I would like to connect with ISKCON Kankavli.',
  )}`;

  return (
    <footer className="relative overflow-hidden bg-[#080F1D] text-[#FAF7F0] border-t border-[#D4AF37]/25 mt-12 sm:mt-16 pb-24 md:pb-12">
      {/* Subtle Panoramic Sanctuary Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={TEMPLE_INFO.images.footerPanorama}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080F1D] via-[#080F1D]/84 via-[60%] to-[#080F1D]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-8 sm:space-y-10">
        {/* Clean 3-Column Minimal Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-13 h-13 rounded-xl bg-[#FFFDF9] p-1 border border-[#D4AF37]/55 overflow-hidden shrink-0 flex items-center justify-center">
                <img
                  src={TEMPLE_INFO.logoImage}
                  alt={t(TEMPLE_INFO.name, lang)}
                  width={TEMPLE_INFO.logoWidth}
                  height={TEMPLE_INFO.logoHeight}
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#FAF7F0]">
                  {t(TEMPLE_INFO.name, lang)}
                </p>
                <p className="text-xs text-[#CFC8BC]">
                  {t(TEMPLE_INFO.addressLine1, lang)}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#D6CFC4] leading-relaxed max-w-sm">
              {lang === 'mr'
                ? 'दर्शन, कीर्तन, भगवद्गीता अभ्यास आणि शुद्ध शाकाहारी पाहुणचाराचे शांत केंद्र.'
                : 'A welcoming sanctuary for darshan, kirtan, Bhagavad Gita study, and pure vegetarian hospitality.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={TEMPLE_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#F5C56B]/60 text-xs font-medium text-[#FAF7F0] transition-colors"
              >
                <Youtube className="w-3.5 h-3.5 text-[#FF6B6B]" aria-hidden="true" />
                <span>YouTube</span>
              </a>
              <a
                href={TEMPLE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#F5C56B]/60 text-xs font-medium text-[#FAF7F0] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <a
                href={TEMPLE_INFO.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#F5C56B]/60 text-xs font-medium text-[#FAF7F0] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#F5C56B]" aria-hidden="true" />
                <span>Justdial</span>
              </a>
            </div>
          </div>

          {/* Visit & Contact Column */}
          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="font-serif text-lg font-semibold text-[#F5C56B]">
              {lang === 'mr' ? 'भेट आणि संपर्क' : 'Visit & Timings'}
            </h3>
            <p className="text-[#D6CFC4] leading-relaxed">
              {t(TEMPLE_INFO.addressLine1, lang)},{' '}
              {t(TEMPLE_INFO.addressLine2, lang)}
            </p>
            <p className="text-xs text-[#CFC8BC] tabular-nums">
              {lang === 'mr' ? 'सकाळ' : 'Morning'}{' '}
              {t(TEMPLE_INFO.morningHours, lang)} ·{' '}
              {lang === 'mr' ? 'सायंकाळ' : 'Evening'}{' '}
              {t(TEMPLE_INFO.eveningHours, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
              <a
                href={TEMPLE_INFO.phoneHref}
                className="min-h-[44px] inline-flex items-center font-medium text-[#FAF7F0] hover:text-[#F5C56B] transition-colors tabular-nums"
              >
                {TEMPLE_INFO.phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center font-medium text-[#4ADE80] hover:text-[#86EFAC] transition-colors"
              >
                {lang === 'mr' ? 'व्हॉट्सॲप संदेश' : 'WhatsApp'}
              </a>
            </div>
          </div>

          {/* Minimal Links Column */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-serif text-lg font-semibold text-[#F5C56B]">
              {lang === 'mr' ? 'विभाग' : 'Explore'}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-sm">
              {FOOTER_PAGES.map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="min-h-[44px] inline-flex items-center text-[#E5DFD5] hover:text-[#F5C56B] transition-colors cursor-pointer"
                  >
                    {t(PAGE_LABELS[page], lang)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="min-h-[44px] inline-flex items-center text-[#E5DFD5] hover:text-[#F5C56B] transition-colors cursor-pointer"
                >
                  {lang === 'mr' ? 'भेट नियोजक' : 'Plan Visit'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CFC8BC]">
          <p>© 2026 {t(TEMPLE_INFO.name, lang)}</p>
          <p className="font-devanagari text-sm text-[#F5C56B] text-center">
            हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे · हरे राम हरे राम, राम राम हरे हरे
          </p>
        </div>
      </div>
    </footer>
  );
}
