import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { AboutView } from './components/AboutView';
import { ContactFooter } from './components/ContactFooter';
import { ContactModal } from './components/ContactModal';
import { DonateView } from './components/DonateView';
import { HomeView } from './components/HomeView';
import { MediaView } from './components/MediaView';
import { PhilosophyView } from './components/PhilosophyView';
import { SundayFeastView } from './components/SundayFeastView';
import { TempleHeader } from './components/TempleHeader';
import { VisitUsView } from './components/VisitUsView';
import {
  PAGE_LABELS,
  PHILOSOPHY_TOPICS,
  TEMPLE_INFO,
  type PageId,
} from './data/templeData';

const THEME_STORAGE_KEY = 'iskcon_kankavli_theme';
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

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#/, '').split('/')[0] as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    PHILOSOPHY_TOPICS[0].id,
  );
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = 'en';
    const pageTitle = PAGE_LABELS[activePage];
    document.title =
      activePage === 'home'
        ? `${TEMPLE_INFO.name} — Bandhkarwadi, Sindhudurg`
        : `${pageTitle} | ${TEMPLE_INFO.name}`;
  }, [activePage]);

  const handleNavigate = useCallback(
    (page: PageId, options?: NavigateOptions) => {
      if (options?.topicId) {
        setSelectedTopicId(options.topicId);
      }
      if (options?.mediaId !== undefined) {
        setSelectedMediaId(options.mediaId);
      } else if (page !== 'media') {
        setSelectedMediaId(null);
      }
      setActivePage(page);
      if (window.location.hash !== `#${page}`) {
        window.history.pushState(null, '', `#${page}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--accent-saffron)]/20">
        <TempleHeader
          activePage={activePage}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {activePage === 'home' && (
                <HomeView
                  onNavigate={handleNavigate}
                  onOpenContactModal={() => setContactModalOpen(true)}
                />
              )}
              {activePage === 'about' && (
                <AboutView onNavigate={handleNavigate} />
              )}
              {activePage === 'visit' && (
                <VisitUsView
                  onOpenContactModal={() => setContactModalOpen(true)}
                />
              )}
              {activePage === 'sunday' && <SundayFeastView />}
              {activePage === 'philosophy' && (
                <PhilosophyView
                  selectedTopicId={selectedTopicId}
                  onSelectTopic={setSelectedTopicId}
                />
              )}
              {activePage === 'media' && (
                <MediaView
                  initialItemId={selectedMediaId}
                  onClearInitialItem={() => setSelectedMediaId(null)}
                />
              )}
              {activePage === 'donate' && <DonateView />}
            </motion.div>
          </AnimatePresence>
        </main>

        <ContactFooter
          onNavigate={handleNavigate}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <ContactModal
          isOpen={contactModalOpen}
          onClose={() => setContactModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
