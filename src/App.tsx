import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { MotionConfig } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { ContactFooter } from './components/ContactFooter';
import { ContactModal } from './components/ContactModal';
import { DonateView } from './components/DonateView';
import { HomeView } from './components/HomeView';
import { MediaView } from './components/MediaView';
import { MobileActionBar } from './components/MobileActionBar';
import { PhilosophyView } from './components/PhilosophyView';
import { SundayFeastView } from './components/SundayFeastView';
import { TempleHeader } from './components/TempleHeader';
import { VisitUsView } from './components/VisitUsView';
import {
  PAGE_LABELS,
  PHILOSOPHY_TOPICS,
  t,
  TEMPLE_INFO,
  UI_COPY,
  type Language,
  type PageId,
} from './data/templeData';

const THEME_STORAGE_KEY = 'iskcon_kankavli_theme';
const LANG_STORAGE_KEY = 'iskcon_kankavli_lang';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'visit',
  'sunday',
  'philosophy',
  'media',
  'donate',
];

export interface NavigateOptions {
  topicId?: string;
  mediaId?: string;
}

function parseHash(): { page: PageId; subId?: string } {
  const raw = window.location.hash.replace(/^#/, '');
  const [rawPage, subId] = raw.split('/');
  const page = VALID_PAGES.includes(rawPage as PageId)
    ? (rawPage as PageId)
    : 'home';
  return { page, subId: subId || undefined };
}

function buildHash(page: PageId, subId?: string): string {
  return subId ? `#${page}/${subId}` : `#${page}`;
}

export function App() {
  const initialHash = parseHash();
  const [activePage, setActivePage] = useState<PageId>(initialHash.page);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(() =>
    initialHash.page === 'philosophy' &&
    initialHash.subId &&
    PHILOSOPHY_TOPICS.some((topic) => topic.id === initialHash.subId)
      ? initialHash.subId
      : PHILOSOPHY_TOPICS[0].id,
  );
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(() =>
    initialHash.page === 'media' && initialHash.subId ? initialHash.subId : null,
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'mr' ? 'mr' : 'en';
    } catch {
      return 'en';
    }
  });
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const isFirstMount = useRef(true);

  const syncStateFromHash = useCallback(() => {
    const { page, subId } = parseHash();
    setActivePage(page);
    if (page === 'philosophy') {
      if (subId && PHILOSOPHY_TOPICS.some((topic) => topic.id === subId)) {
        setSelectedTopicId(subId);
      }
      setSelectedMediaId(null);
    } else if (page === 'media') {
      setSelectedMediaId(subId ?? null);
    } else {
      setSelectedMediaId(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    window.addEventListener('hashchange', syncStateFromHash);
    return () => window.removeEventListener('hashchange', syncStateFromHash);
  }, [syncStateFromHash]);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage error
    }
  }, [lang]);

  useEffect(() => {
    const templeName = t(TEMPLE_INFO.name, lang);
    const pageTitle = t(PAGE_LABELS[activePage], lang);
    document.title =
      activePage === 'home'
        ? `${templeName} — ${t(TEMPLE_INFO.addressLine1, lang)}`
        : `${pageTitle} | ${templeName}`;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    mainRef.current?.focus({ preventScroll: true });
  }, [activePage, lang]);

  const handleNavigate = useCallback(
    (page: PageId, options?: NavigateOptions) => {
      let subId: string | undefined;
      if (page === 'philosophy') {
        const nextTopic = options?.topicId ?? selectedTopicId;
        setSelectedTopicId(nextTopic);
        subId = nextTopic;
      } else if (page === 'media') {
        const nextMedia = options?.mediaId ?? undefined;
        setSelectedMediaId(nextMedia ?? null);
        subId = nextMedia;
      } else {
        setSelectedMediaId(null);
      }

      setActivePage(page);
      const nextHash = buildHash(page, subId);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [selectedTopicId],
  );

  const handleSelectTopic = useCallback((topicId: string) => {
    setSelectedTopicId(topicId);
    const nextHash = buildHash('philosophy', topicId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleSelectMediaItem = useCallback((mediaId: string | null) => {
    setSelectedMediaId(mediaId);
    const nextHash = buildHash('media', mediaId ?? undefined);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const pageAnnouncement = `${t(PAGE_LABELS[activePage], lang)} — ${t(
    TEMPLE_INFO.name,
    lang,
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent-saffron)]/20">
        {gmpQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[var(--accent-blue)] focus:text-white focus:text-sm focus:font-semibold"
        >
          {t(UI_COPY.skipToContent, lang)}
        </a>

        <div role="status" aria-live="polite" className="sr-only">
          {pageAnnouncement}
        </div>

        <TempleHeader
          activePage={activePage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'mr' : 'en'))}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <main
          id="main-content"
          ref={mainRef}
          tabIndex={-1}
          className="flex-1 outline-none"
        >
          {activePage === 'home' && (
            <HomeView
              lang={lang}
              isDark={isDark}
              onNavigate={handleNavigate}
              onOpenContactModal={() => setContactModalOpen(true)}
            />
          )}
          {activePage === 'about' && (
            <AboutView lang={lang} onNavigate={handleNavigate} />
          )}
          {activePage === 'visit' && (
            <VisitUsView
              lang={lang}
              isDark={isDark}
              onOpenContactModal={() => setContactModalOpen(true)}
            />
          )}
          {activePage === 'sunday' && <SundayFeastView lang={lang} />}
          {activePage === 'philosophy' && (
            <PhilosophyView
              lang={lang}
              selectedTopicId={selectedTopicId}
              onSelectTopic={handleSelectTopic}
            />
          )}
          {activePage === 'media' && (
            <MediaView
              lang={lang}
              initialItemId={selectedMediaId}
              onSelectItem={handleSelectMediaItem}
            />
          )}
          {activePage === 'donate' && <DonateView lang={lang} />}
        </main>

        <ContactFooter
          lang={lang}
          onNavigate={handleNavigate}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <MobileActionBar lang={lang} />

        {/* Desktop Direct WhatsApp Contact Button */}
        <a
          href={`${TEMPLE_INFO.whatsappHref}?text=${encodeURIComponent(
            lang === 'mr'
              ? 'हरे कृष्ण! मला इस्कॉन कणकवली मंदिराबाबत माहिती हवी आहे.'
              : 'Hare Krishna! I would like to connect with ISKCON Kankavli.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            lang === 'mr'
              ? `व्हॉट्सॲपवर संपर्क साधा (${TEMPLE_INFO.phoneDisplay})`
              : `Chat on WhatsApp (${TEMPLE_INFO.phoneDisplay})`
          }
          className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 h-12 px-5 rounded-full bg-[#0E7458] hover:bg-[#0B5C46] text-white text-sm font-semibold shadow-lg border border-white/15 transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{lang === 'mr' ? 'व्हॉट्सॲप संपर्क' : 'WhatsApp'}</span>
        </a>

        {contactModalOpen && (
          <ContactModal
            lang={lang}
            isOpen={contactModalOpen}
            onClose={() => setContactModalOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
