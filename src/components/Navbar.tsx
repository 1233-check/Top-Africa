import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { TopLogo } from './TopLogo';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

const NAV_LINKS = [
  { label: 'Reflections', href: '#reflections' },
  { label: 'About', href: '#philosophy' },
  { label: 'Impact', href: '#impact' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Leadership', href: '#founders' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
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
          ? 'bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E5DFD3] text-[#163A2E] shadow-[0_6px_28px_-18px_rgba(13,36,28,0.18)]'
          : 'bg-transparent border-b border-transparent text-[#FAF8F4]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 sm:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#top');
          }}
          className={`rounded focus:outline-none focus-visible:ring-2 ${
            scrolled ? 'focus-visible:ring-[#163A2E]' : 'focus-visible:ring-[#FAF8F4]'
          }`}
          aria-label="Trees of Peace Africa Home"
        >
          <TopLogo inverted={!scrolled} />
        </a>

        {/* Center Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className={`relative py-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                scrolled
                  ? 'text-[#163A2E]/85 hover:text-[#163A2E] after:bg-[#D26628]'
                  : 'text-[#FAF8F4]/90 hover:text-white after:bg-[#E5C170]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden lg:flex items-center">
          <button
            type="button"
            onClick={() => handleLinkClick('#donate')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D26628] px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-white transition-colors duration-200 hover:bg-[#B8541D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D26628]"
          >
            Support Our Work
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className={`lg:hidden inline-flex items-center justify-center rounded-full border p-2.5 backdrop-blur-md transition-colors cursor-pointer ${
            scrolled
              ? 'border-[#E5DFD3] bg-[#FAF8F4]/95 text-[#163A2E]'
              : 'border-white/30 bg-white/10 text-[#FAF8F4]'
          }`}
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
            className="lg:hidden overflow-hidden border-b border-[#E5DFD3] bg-[#FAF8F4]/98 backdrop-blur-md text-[#163A2E]"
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
                onClick={() => handleLinkClick('#donate')}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-5 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Support Our Work
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
