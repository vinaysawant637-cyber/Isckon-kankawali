import { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  Expand,
  Film,
  Image as ImageIcon,
  Info,
  X,
} from 'lucide-react';
import {
  MEDIA_ITEMS,
  TEMPLE_INFO,
  type MediaCollectionItem,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface MediaViewProps {
  initialItemId?: string | null;
  onClearInitialItem?: () => void;
}

type CategoryFilter = 'all' | MediaCollectionItem['category'];
type FormatFilter = 'all' | 'photograph' | 'artwork' | 'kirtan-note';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'temple-gallery', label: 'Temple Gallery' },
  { id: 'heritage', label: 'Srila Prabhupada & Lineage' },
  { id: 'kirtan', label: 'Kirtan & Bhajans' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'sunday-feast', label: 'Sunday Feast' },
  { id: 'seva', label: 'Community Seva' },
  { id: 'wisdom', label: 'Spiritual Knowledge' },
];

export function MediaView({
  initialItemId,
  onClearInitialItem,
}: MediaViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [lightboxItem, setLightboxItem] = useState<MediaCollectionItem | null>(
    () =>
      initialItemId
        ? MEDIA_ITEMS.find((item) => item.id === initialItemId) || null
        : null,
  );

  useEffect(() => {
    if (!initialItemId) return;
    const matched =
      MEDIA_ITEMS.find((item) => item.id === initialItemId) || null;
    if (matched) {
      setLightboxItem(matched);
    }
  }, [initialItemId]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        onClearInitialItem?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, onClearInitialItem]);

  const filteredItems = useMemo(() => {
    return MEDIA_ITEMS.filter((item) => {
      const catOk =
        categoryFilter === 'all' || item.category === categoryFilter;
      const fmtOk = formatFilter === 'all' || item.format === formatFilter;
      return catOk && fmtOk;
    });
  }, [categoryFilter, formatFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron)]">
          Media &amp; Devotional Gallery
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          Atmosphere, Heritage, Kirtan &amp; Sacred Hospitality
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Explore curated devotional visuals introducing ISKCON’s Founder-Acharya,
          morning sanctuary stillness, Hare Krishna kirtan, Bhagavad Gita study,
          festivals, and vegetarian prasadam.
        </p>
      </header>

      {/* Truthful Visual Disclosure Banner */}
      <div className="rounded-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-elevated)]/70 p-5 flex items-start gap-3.5">
        <Info
          className="w-5 h-5 text-[var(--accent-saffron)] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
          Authentic darshan photography of the ISKCON Kankavli altar, archival
          portraits of Srila Prabhupada, and Bhagavad Gita As It Is are
          featured alongside clearly labeled illustrative devotional scenes.
        </p>
      </div>

      <SacredOrnament />

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Category filter"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-saffron)] text-white border-[var(--accent-saffron)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className="flex items-center gap-2 shrink-0"
          role="group"
          aria-label="Format filter"
        >
          {(
            [
              { id: 'all', label: 'All Formats' },
              { id: 'photograph', label: 'Archival Photo' },
              { id: 'artwork', label: 'Artwork' },
              { id: 'kirtan-note', label: 'Kirtan Note' },
            ] as const
          ).map((fmt) => {
            const active = formatFilter === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setFormatFilter(fmt.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-blue)] text-white border-[var(--accent-blue)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fmt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-12 text-center space-y-3">
          <p className="font-serif text-2xl text-[var(--text-primary)]">
            No gallery items match the selected filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setFormatFilter('all');
            }}
            className="text-sm font-medium text-[var(--accent-saffron)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Open preview: ${item.title}`}
                  className="relative block w-full h-64 overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                      item.isAuthenticPhoto ? 'object-top' : 'object-center'
                    }`}
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#0D121B]/75 text-[#F7F2E8] flex items-center justify-center">
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="uppercase tracking-wider text-[var(--accent-gold)]">
                      {item.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                      {item.format === 'photograph' ? (
                        <Camera className="w-3.5 h-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                      ) : item.format === 'kirtan-note' ? (
                        <Film className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {item.format === 'photograph'
                        ? 'Authentic Photo'
                        : item.format === 'kirtan-note'
                        ? 'Kirtan Note'
                        : 'Illustrative Artwork'}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#0D121B]/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          onClick={() => {
            setLightboxItem(null);
            onClearInitialItem?.();
          }}
        >
          <div
            className="max-w-3xl w-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ResilientImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                className={`w-full max-h-[65vh] object-cover ${
                  lightboxItem.isAuthenticPhoto ? 'object-top' : 'object-center'
                }`}
              />
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  onClearInitialItem?.();
                }}
                aria-label="Close preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#0D121B]/80 text-[#F7F2E8] hover:bg-[#0D121B] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-gold)]">
                {lightboxItem.categoryLabel}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {lightboxItem.caption}
              </p>
              <p className="text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
                {lightboxItem.note}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
