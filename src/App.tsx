import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { AboutFoundersSection } from './components/AboutFoundersSection';
import { CommunityCentreSection } from './components/CommunityCentreSection';
import { DonateModal } from './components/DonateModal';
import { DonateSection } from './components/DonateSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { PartnersAndUpdatesSection } from './components/PartnersAndUpdatesSection';
import { ProgrammesSection } from './components/ProgrammesSection';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedCauseId, setSelectedCauseId] = useState('support-education');
  const [donateModalOpen, setDonateModalOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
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

  const handleSupportCause = useCallback(
    (causeId: string) => {
      setSelectedCauseId(causeId);
      scrollToHref('#donate');
    },
    [scrollToHref]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F4] text-[#1A1D1B]">
        <Navbar onNavigate={scrollToHref} onOpenDonate={() => setDonateModalOpen(true)} />

        <main>
          <Hero onNavigate={scrollToHref} onOpenDonate={() => setDonateModalOpen(true)} />
          <ImpactSection />
          <ProgrammesSection onSupportProgramme={handleSupportCause} />
          <CommunityCentreSection onContribute={() => handleSupportCause('support-centre')} />
          <AboutFoundersSection />
          <DonateSection
            selectedCauseId={selectedCauseId}
            onSelectCause={setSelectedCauseId}
            onOpenDonate={() => setDonateModalOpen(true)}
          />
          <PartnersAndUpdatesSection />
        </main>

        <Footer onNavigate={scrollToHref} onOpenDonate={() => setDonateModalOpen(true)} />

        <DonateModal
          open={donateModalOpen}
          onClose={() => setDonateModalOpen(false)}
          selectedCauseId={selectedCauseId}
          onSelectCause={setSelectedCauseId}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
