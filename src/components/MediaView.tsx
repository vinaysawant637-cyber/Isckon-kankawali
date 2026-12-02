import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Expand,
  Film,
  Image as ImageIcon,
  Info,
  Instagram,
  X,
  Youtube,
} from 'lucide-react';
import {
  MEDIA_ITEMS,
  t,
  TEMPLE_INFO,
  type Language,
  type LocalizedText,
  type MediaCollectionItem,
} from '../data/templeData';
import { useModalFocusTrap } from '../hooks/useModalFocusTrap';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface MediaViewProps {
  lang: Language;
  initialItemId?: string | null;
  onSelectItem?: (itemId: string | null) => void;
}

type CategoryFilter = 'all' | MediaCollectionItem['category'];
type FormatFilter = 'all' | 'photograph' | 'artwork' | 'kirtan-note';

const CATEGORY_TABS: { id: CategoryFilter; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All', mr: 'सर्व' } },
  { id: 'temple-gallery', label: { en: 'Temple Gallery', mr: 'मंदिर दर्शन' } },
  { id: 'heritage', label: { en: 'Srila Prabhupada & Lineage', mr: 'श्रील प्रभुपाद व परंपरा' } },
  { id: 'kirtan', label: { en: 'Kirtan & Bhajans', mr: 'कीर्तन व भजन' } },
  { id: 'festivals', label: { en: 'Festivals', mr: 'उत्सव' } },
  { id: 'sunday-feast', label: { en: 'Sunday Feast', mr: 'रविवार महाप्रसाद' } },
  { id: 'seva', label: { en: 'Community Seva', mr: 'मंदिर सेवा' } },
  { id: 'wisdom', label: { en: 'Spiritual Knowledge', mr: 'गीता ज्ञान' } },
];

const FORMAT_TABS: { id: FormatFilter; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Formats', mr: 'सर्व प्रकार' } },
  { id: 'photograph', label: { en: 'Archival Photo', mr: 'वास्तविक छायाचित्र' } },
  { id: 'artwork', label: { en: 'Artwork', mr: 'भक्ती चित्र' } },
  { id: 'kirtan-note', label: { en: 'Kirtan Note', mr: 'कीर्तन नोंद' } },
];

export function MediaView({
  lang,
  initialItemId,
  onSelectItem,
}: MediaViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<MediaCollectionItem | null>(
    () =>
      initialItemId
        ? MEDIA_ITEMS.find((item) => item.id === initialItemId) || null
        : null,
  );

  const lightboxRef = useRef<HTMLDivElement>(null);

  const closeLightbox = () => {
    setLightboxItem(null);
    onSelectItem?.(null);
  };

  useModalFocusTrap(Boolean(lightboxItem), closeLightbox, lightboxRef);

  useEffect(() => {
    if (!initialItemId) {
      setLightboxItem(null);
      return;
    }
    const matched =
      MEDIA_ITEMS.find((item) => item.id === initialItemId) || null;
    setLightboxItem(matched);
  }, [initialItemId]);

  const openLightbox = (item: MediaCollectionItem) => {
    setLightboxItem(item);
    onSelectItem?.(item.id);
  };

  const filteredItems = useMemo(() => {
    return MEDIA_ITEMS.filter((item) => {
      const catOk =
        categoryFilter === 'all' || item.category === categoryFilter;
      const fmtOk = formatFilter === 'all' || item.format === formatFilter;
      return catOk && fmtOk;
    });
  }, [categoryFilter, formatFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10 sm:space-y-14">
      {/* Header */}
      <header className="max-w-3xl space-y-3 sm:space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr' ? 'गॅलरी व भक्तिमय संग्रह' : 'Media & Devotional Gallery'}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'दर्शन, परंपरा, कीर्तन आणि मंदिर जीवन'
            : 'Atmosphere, Heritage, Kirtan & Sacred Hospitality'}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'इस्कॉन कणकवलीचा गाभारा, श्रील प्रभुपादांचे ऐतिहासिक छायाचित्र, श्रीमद्भगवद्गीता, कीर्तन आणि सात्त्विक प्रसादाचे दर्शन घ्या.'
            : 'Explore curated devotional visuals introducing ISKCON’s Founder-Acharya, morning sanctuary stillness, Hare Krishna kirtan, Bhagavad Gita study, festivals, and vegetarian prasadam.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={TEMPLE_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors"
          >
            <Youtube className="w-4 h-4 text-[#C4302B]" aria-hidden="true" />
            <span>
              {lang === 'mr' ? 'यूट्यूब चॅनल' : 'Watch on YouTube'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
          </a>

          <a
            href={TEMPLE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-medium text-[var(--text-primary)] transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#C13584]" aria-hidden="true" />
            <span>
              {lang === 'mr' ? 'इन्स्टाग्राम' : 'Follow on Instagram'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Truthful Visual Disclosure Banner */}
      <div className="rounded-2xl border border-[var(--accent-gold)]/50 bg-[var(--bg-elevated)]/70 p-5 flex items-start gap-3.5">
        <Info
          className="w-5 h-5 text-[var(--accent-saffron-text)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
          {lang === 'mr'
            ? 'इस्कॉन कणकवली गाभाऱ्याची प्रत्यक्ष दर्शन छायाचित्रे, श्रील प्रभुपादांचे ऐतिहासिक छायाचित्र आणि भगवद्गीतेचे खरे फोटो येथे प्रातिनिधिक भक्तिमय चित्रांसह दिले आहेत.'
            : 'Authentic darshan photography of the ISKCON Kankavli altar, archival portraits of Srila Prabhupada, and Bhagavad Gita As It Is are featured alongside clearly labeled illustrative devotional scenes.'}
        </p>
      </div>

      <SacredOrnament />

      {/* Filters — Single-line horizontal snap rails on mobile, wrapping grid on sm+ */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <div
          className="no-scrollbar flex sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
          role="group"
          aria-label={lang === 'mr' ? 'विभाग निवडा' : 'Category filter'}
        >
          {CATEGORY_TABS.map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategoryFilter(tab.id)}
                className={`snap-start min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-saffron-btn)] text-white border-[var(--accent-saffron-btn)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t(tab.label, lang)}
              </button>
            );
          })}
        </div>

        <div
          className="no-scrollbar flex sm:flex-wrap items-center gap-2 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1"
          role="group"
          aria-label={lang === 'mr' ? 'प्रकार निवडा' : 'Format filter'}
        >
          {FORMAT_TABS.map((fmt) => {
            const active = formatFilter === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFormatFilter(fmt.id)}
                className={`snap-start min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-blue)] text-white border-[var(--accent-blue)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t(fmt.label, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'निवडलेल्या निकषांनुसार छायाचित्रे आढळली नाहीत.'
              : 'No gallery items match the selected filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setFormatFilter('all');
            }}
            className="min-h-[44px] px-5 rounded-full border border-[var(--border-subtle)] text-sm font-semibold text-[var(--accent-saffron-text)] cursor-pointer"
          >
            {lang === 'mr' ? 'सर्व फिल्टर काढा' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65 hover:shadow-md transition-all bg-[var(--bg-surface)] flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  aria-label={`${lang === 'mr' ? 'मोठे पहा: ' : 'Open preview: '}${t(
                    item.title,
                    lang,
                  )}`}
                  className="relative block w-full aspect-[4/3] overflow-hidden cursor-pointer bg-[var(--bg-elevated)]"
                >
                  <ResilientImage
                    src={item.image}
                    width={item.width}
                    height={item.height}
                    alt={t(item.imageAlt, lang)}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      item.isAuthenticPhoto
                        ? 'object-top'
                        : item.id === 'media-krishna-art'
                        ? 'object-[50%_22%]'
                        : 'object-center'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-11 h-11 rounded-full bg-[#0D121B]/80 text-[#F7F2E8] flex items-center justify-center"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="uppercase tracking-wider text-[var(--accent-gold-text)]">
                      {t(item.categoryLabel, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                      {item.format === 'photograph' ? (
                        <Camera
                          className="w-3.5 h-3.5 text-[var(--accent-blue-text)]"
                          aria-hidden="true"
                        />
                      ) : item.format === 'kirtan-note' ? (
                        <Film className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {item.format === 'photograph'
                        ? lang === 'mr'
                          ? 'वास्तविक छायाचित्र'
                          : 'Authentic Photo'
                        : item.format === 'kirtan-note'
                        ? lang === 'mr'
                          ? 'कीर्तन नोंद'
                          : 'Kirtan Note'
                        : lang === 'mr'
                        ? 'भक्ती चित्र'
                        : 'Illustrative Artwork'}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {t(item.title, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {t(item.caption, lang)}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-3 border-t border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {t(item.note, lang)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Accessible Lightbox Modal (Mobile Bottom Sheet -> Desktop Dialog) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0D121B]/85 backdrop-blur-sm p-0 sm:p-8 flex items-end sm:items-center justify-center"
          onClick={closeLightbox}
        >
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            tabIndex={-1}
            className="max-w-3xl w-full max-h-[92dvh] rounded-t-3xl sm:rounded-2xl overflow-y-auto overscroll-contain border-t sm:border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl outline-none pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-3 pb-1.5 flex justify-center bg-[var(--bg-elevated)]">
              <span
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-[var(--border-subtle)]"
              />
            </div>

            <div className="relative bg-[var(--bg-elevated)]">
              <ResilientImage
                src={lightboxItem.image}
                width={lightboxItem.width}
                height={lightboxItem.height}
                alt={t(lightboxItem.imageAlt, lang)}
                className={`w-full max-h-[54dvh] sm:max-h-[62vh] object-contain ${
                  lightboxItem.isAuthenticPhoto ? 'object-top' : 'object-center'
                }`}
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={lang === 'mr' ? 'छायाचित्र बंद करा' : 'Close preview'}
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-[#0D121B]/85 text-[#F7F2E8] hover:bg-[#0D121B] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 sm:p-6 space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-gold-text)]">
                {t(lightboxItem.categoryLabel, lang)}
              </p>
              <h3
                id="lightbox-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
              >
                {t(lightboxItem.title, lang)}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {t(lightboxItem.caption, lang)}
              </p>
              <p className="text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
                {t(lightboxItem.note, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
