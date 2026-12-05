import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import ThemeOptions from './components/ThemeOptions';
import HomeSection from './components/HomeSection';
import { THEME_COLORS } from './data/portfolioData';
import { trackPageView } from './utils/analytics';

// Code-split off-tab sections for fast initial load, prefetched once idle
const loadAbout = () => import('./components/AboutSection');
const loadResume = () => import('./components/ResumeSection');
const loadPortfolio = () => import('./components/PortfolioSection');
const loadContact = () => import('./components/ContactSection');

const AboutSection = lazy(loadAbout);
const ResumeSection = lazy(loadResume);
const PortfolioSection = lazy(loadPortfolio);
const ContactSection = lazy(loadContact);

const VALID_SECTIONS = ['home', 'about', 'resume', 'portfolio', 'contact'];

function getInitialSection() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_SECTIONS.includes(hash) ? hash : 'home';
}

function renderSection(id) {
  switch (id) {
    case 'home':
      return <HomeSection />;
    case 'about':
      return <AboutSection />;
    case 'resume':
      return <ResumeSection />;
    case 'portfolio':
      return <PortfolioSection />;
    case 'contact':
      return <ContactSection />;
    default:
      return <HomeSection />;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState(getInitialSection);
  const [leavingSection, setLeavingSection] = useState(null);
  const [direction, setDirection] = useState('forward');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accent, setAccent] = useState(THEME_COLORS[0].hex);
  const timerRef = useRef(null);

  // Prefetch the tiny (1-2.6 KB) tab chunks during browser idle time so tab switches are instant
  useEffect(() => {
    const prefetch = () => {
      loadAbout();
      loadResume();
      loadPortfolio();
      loadContact();
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 600);
    return () => clearTimeout(id);
  }, []);

  const transitionTo = useCallback(
    (nextId) => {
      if (nextId === activeSection || !VALID_SECTIONS.includes(nextId)) return;

      const prevIdx = VALID_SECTIONS.indexOf(activeSection);
      const nextIdx = VALID_SECTIONS.indexOf(nextId);

      setDirection(nextIdx >= prevIdx ? 'forward' : 'backward');
      setLeavingSection(activeSection);
      setActiveSection(nextId);

      if (window.location.hash !== `#${nextId}`) {
        window.history.replaceState(null, '', `#${nextId}`);
      }

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setLeavingSection(null);
      }, 850);
    },
    [activeSection]
  );

  useEffect(() => {
    trackPageView(activeSection);
  }, [activeSection]);

  useEffect(() => {
    const onHashChange = () => transitionTo(getInitialSection());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [transitionTo]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectColor = (color) => {
    setAccent(color.hex);
    document.documentElement.style.setProperty('--accent', color.hex);
    document.documentElement.style.setProperty('--accent-dark', color.dark);
  };

  const outClass =
    direction === 'forward' ? 'pt-page-scaleDown' : 'pt-page-scaleDownUp';
  const inClass =
    direction === 'forward'
      ? 'pt-page-scaleUpDown pt-page-delay300'
      : 'pt-page-scaleUp pt-page-delay300';

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#1e1f22]">
      <Sidebar
        activeSection={activeSection}
        onSelect={transitionTo}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <ThemeOptions accent={accent} onSelectColor={handleSelectColor} />

      <main className="relative h-full flex-1 pt-[50px] md:pt-0 md:ml-[200px] overflow-hidden bg-[#1e1f22]">
        <Suspense fallback={null}>
          {/* Outgoing Section */}
          {leavingSection && (
            <div
              key={`leaving-${leavingSection}`}
              className={`absolute inset-0 pt-[50px] md:pt-0 z-10 pointer-events-none will-change-transform ${outClass}`}
            >
              {renderSection(leavingSection)}
            </div>
          )}

          {/* Active / Incoming Section */}
          <div
            key={`active-${activeSection}`}
            className={`absolute inset-0 pt-[50px] md:pt-0 z-20 will-change-transform ${
              leavingSection ? inClass : ''
            }`}
          >
            {renderSection(activeSection)}
          </div>
        </Suspense>
      </main>
    </div>
  );
}
