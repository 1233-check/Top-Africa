import { useCallback, useEffect, useRef, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { AdminEditor } from './components/AdminEditor';
import { DonateSection } from './components/DonateSection';
import { EnvironmentalWaterSection } from './components/EnvironmentalWaterSection';
import { Footer } from './components/Footer';
import { FoundersSection } from './components/FoundersSection';
import { Hero } from './components/Hero';
import { ImpactSection } from './components/ImpactSection';
import { InternationalMinistriesSection } from './components/InternationalMinistriesSection';
import { Navbar } from './components/Navbar';
import { PhilosophySection } from './components/PhilosophySection';
import { ProgrammesBentoSection } from './components/ProgrammesBentoSection';
import { ReflectionsSection } from './components/ReflectionsSection';
import { ContentProvider } from './data/contentStore';

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname === '/admin' || window.location.hash === '#/admin';
}

function PublicSite({ onOpenAdmin }: { onOpenAdmin: () => void }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedTopic, setSelectedTopic] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToHref = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = id === 'top' ? document.body : document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'top' ? 0 : -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePrivateInquire = useCallback(
    (topic: string) => {
      setSelectedTopic(topic);
      scrollToHref('#donate');
    },
    [scrollToHref]
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A1D1B]">
      <Navbar onNavigate={scrollToHref} />

      <main>
        <Hero onNavigate={scrollToHref} />
        <ReflectionsSection />
        <PhilosophySection />
        <ImpactSection />
        <ProgrammesBentoSection onPrivateInquire={handlePrivateInquire} />
        <EnvironmentalWaterSection />
        <FoundersSection />
        <InternationalMinistriesSection />
        <DonateSection selectedTopic={selectedTopic} onSelectTopic={setSelectedTopic} onNavigate={scrollToHref} />
      </main>

      <Footer onNavigate={scrollToHref} onOpenAdmin={onOpenAdmin} />
    </div>
  );
}

export function App() {
  const [adminMode, setAdminMode] = useState<boolean>(isAdminPath);

  useEffect(() => {
    const onPopState = () => setAdminMode(isAdminPath());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setAdminMode(true);
    window.scrollTo(0, 0);
  };

  const exitAdmin = () => {
    window.history.pushState({}, '', '/');
    setAdminMode(false);
    window.scrollTo(0, 0);
  };

  return (
    <ContentProvider>
      <MotionConfig reducedMotion="user">
        <LayoutGroup>
          {adminMode ? <AdminEditor onExitAdmin={exitAdmin} /> : <PublicSite onOpenAdmin={openAdmin} />}
        </LayoutGroup>
      </MotionConfig>
    </ContentProvider>
  );
}

export default App;
