import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { t, TEMPLE_INFO, type Language } from '../data/templeData';

interface GoogleSanctuaryMapProps {
  lang: Language;
  isDark?: boolean;
  heightClass?: string;
}

const GOOGLE_MAPS_API_KEY = (
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
)?.trim();

function SanctuaryMarker({ lang }: { lang: Language }) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={TEMPLE_INFO.coordinates}
        title={t(TEMPLE_INFO.name, lang)}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#C9642A"
          borderColor="#8B3A0E"
          glyphColor="#FFFDF9"
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900 space-y-1">
            <p className="font-semibold text-sm leading-snug">
              {t(TEMPLE_INFO.name, lang)}
            </p>
            <p className="text-xs text-slate-600 leading-snug">
              {t(TEMPLE_INFO.addressLine1, lang)}
            </p>
            <a
              href={TEMPLE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline pt-0.5"
            >
              <span>
                {lang === 'mr'
                  ? 'गुगल मॅप्सवर दिशा पहा'
                  : 'Directions in Google Maps'}
              </span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function GoogleSanctuaryMap({
  lang,
  isDark = false,
  heightClass = 'h-64 sm:h-72 lg:h-[300px]',
}: GoogleSanctuaryMapProps) {
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setLoadFailed(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  if (!GOOGLE_MAPS_API_KEY || loadFailed) {
    return (
      <div
        className={`${heightClass} w-full bg-[var(--bg-elevated)]/80 flex flex-col items-center justify-center text-center p-6 space-y-3`}
      >
        <span className="w-11 h-11 rounded-full bg-[var(--accent-saffron)]/15 border border-[var(--accent-saffron)]/35 flex items-center justify-center text-[var(--accent-saffron-text)]">
          <MapPin className="w-5 h-5" aria-hidden="true" />
        </span>
        <div className="space-y-1 max-w-sm">
          <p className="font-serif text-xl font-semibold text-[var(--text-primary)]">
            {t(TEMPLE_INFO.name, lang)}
          </p>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {t(TEMPLE_INFO.addressLine1, lang)}, {t(TEMPLE_INFO.addressLine2, lang)}
          </p>
        </div>
        <a
          href={TEMPLE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-semibold transition-colors"
        >
          <span>
            {lang === 'mr' ? 'गुगल मॅप्सवर उघडा' : 'Open in Google Maps'}
          </span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${heightClass} bg-[var(--bg-elevated)]`}>
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        libraries={['marker']}
        language={lang === 'mr' ? 'mr' : 'en'}
        region="IN"
        onError={() => setLoadFailed(true)}
      >
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={TEMPLE_INFO.coordinates}
          defaultZoom={15}
          colorScheme={isDark ? 'DARK' : 'LIGHT'}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          zoomControl={true}
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
        >
          <SanctuaryMarker lang={lang} />
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
