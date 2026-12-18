import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Heart } from 'lucide-react';
import { SITE_META } from '../data/content';
import { MEDIA } from '../data/media';

interface HeroProps {
  onNavigate: (href: string) => void;
  onOpenDonate: () => void;
}

export function Hero({ onNavigate, onOpenDonate }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.07]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-10 overflow-hidden bg-[#FAF8F4]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D26628]" aria-hidden="true" />
              <p className="kicker text-[#525C57]">
                {SITE_META.location} — {SITE_META.registration}
              </p>
            </div>

            <h1 className="font-editorial text-[2.65rem] sm:text-[3.6rem] lg:text-[4.35rem] font-normal text-[#163A2E] leading-[1.03] tracking-[-0.028em]">
              Planting seeds of <em className="italic font-normal text-[#D26628]">peace</em> for generations to come.
            </h1>

            <p className="max-w-[50ch] text-base sm:text-[17px] leading-[1.68] text-[#525C57]">
              {SITE_META.heroSubheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onOpenDonate}
                className="inline-flex items-center gap-2 rounded-full bg-[#D26628] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#BA561D] cursor-pointer"
              >
                <Heart className="h-4 w-4" strokeWidth={1.8} />
                Donate Now
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#donate')}
                className="inline-flex items-center gap-2 rounded-full border border-[#163A2E]/25 px-6 py-3.5 text-sm font-semibold text-[#163A2E] transition-colors duration-200 hover:border-[#163A2E] hover:bg-white cursor-pointer"
              >
                Partner With Us
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#programmes')}
                className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-[#163A2E] border-b border-[#163A2E]/30 transition-colors hover:border-[#D26628] hover:text-[#D26628] cursor-pointer"
              >
                <span>Explore Our Mission</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </motion.div>

          {/* Right Framed Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <figure className="space-y-3">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#F1EDE4]">
                <motion.img
                  style={{ y: imageY, scale: imageScale }}
                  src={MEDIA.hero.src}
                  alt={MEDIA.hero.alt}
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 text-xs text-[#525C57]">
                <span className="font-editorial italic text-[13px] text-[#163A2E]/85">
                  Harare, Zimbabwe — Walking together in dignity and hope.
                </span>
                <span className="kicker text-[10px] text-[#525C57]/80 shrink-0">TOP Africa</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom Strip */}
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 pt-7 mt-8 border-t border-[#E5DFD3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-editorial italic text-[15px] text-[#163A2E]/90">
          {SITE_META.faithTagline}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('#impact')}
          className="inline-flex items-center gap-2 kicker text-[#525C57] hover:text-[#163A2E] transition-colors cursor-pointer"
        >
          <span>Scroll to Impact</span>
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}
