import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { TopLogo } from './TopLogo';

interface NavbarProps {
  onNavigate: (href: string) => void;
  onOpenDonate: () => void;
}

export function Navbar({ onNavigate, onOpenDonate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#E5DFD3]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#top');
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#163A2E] rounded"
          aria-label="Trees of Peace Africa Home"
        >
          <TopLogo />
        </a>

        {/* Center Navigation (Max 5 links) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="text-[13.5px] font-medium tracking-[0.01em] text-[#1A1D1B]/80 transition-colors hover:text-[#163A2E] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D26628] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('#donate')}
            className="text-[13px] font-medium text-[#163A2E] hover:text-[#D26628] transition-colors px-2 py-1.5 cursor-pointer"
          >
            Get Involved
          </button>
          <button
            type="button"
            onClick={onOpenDonate}
            className="inline-flex items-center gap-2 rounded-full bg-[#D26628] px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#BA561D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D26628]"
          >
            <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
            Donate
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#E5DFD3] bg-[#FAF8F4]/95 p-2.5 text-[#163A2E] backdrop-blur-xs cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-b border-[#E5DFD3] bg-[#FAF8F4]/98 backdrop-blur-md"
          >
            <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="py-2.5 font-editorial text-xl text-[#163A2E] border-b border-[#E5DFD3]/70 last:border-none"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDonate();
                }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-5 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                <Heart className="h-4 w-4" strokeWidth={1.8} />
                Donate Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
