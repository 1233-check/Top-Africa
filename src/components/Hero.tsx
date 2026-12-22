import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';

interface HeroProps {
  onNavigate: (href: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_OUT_EXPO },
  },
};

export function Hero({ onNavigate }: HeroProps) {
  const { content } = useSiteContent();
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[95vh] h-[100svh] max-h-[1080px] w-full flex flex-col justify-end overflow-hidden bg-[#0D241C]"
    >
      {/* Full-Bleed Cinematic Background with Gentle Scroll Parallax & Load Scale-In */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0 -bottom-[14%] will-change-transform"
        aria-hidden="true"
      >
        <motion.img
          src={content.hero.heroImageSrc}
          alt={content.hero.heroImageAlt}
          initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
          className="h-full w-full object-cover object-[66%_35%] md:object-[58%_40%]"
        />
      </motion.div>

      {/* Editorial Multi-Stop Gradient Scrims (Warmth Preserved + Razor-Sharp Contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D241C]/90 via-[#163A2E]/45 to-[#0D241C]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D241C]/72 via-[#163A2E]/28 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0D241C]/48 to-transparent"
      />

      {/* Asymmetrical Lower-Left Editorial Messaging */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 pt-28 pb-10 sm:pb-14 lg:pb-16">
        <motion.div
          variants={heroContainerVariants}
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="max-w-3xl space-y-5 sm:space-y-6"
        >
          {/* Eyebrow */}
          <motion.p
            variants={heroItemVariants}
            className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#E5C170]"
          >
            {content.hero.eyebrow}
          </motion.p>

          {/* Main Editorial Serif Headline */}
          <motion.h1
            variants={heroItemVariants}
            className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#FAF8F4] leading-[1.03] tracking-[-0.02em]"
          >
            {content.hero.headlineLead}{' '}
            <em className="italic font-normal text-[#FAF8F4]">{content.hero.headlineAccent}</em>{' '}
            {content.hero.headlineEnd}
          </motion.h1>

          {/* Emotional & Philosophical Subheadline */}
          <motion.p
            variants={heroItemVariants}
            className="max-w-[58ch] font-sans text-base sm:text-lg md:text-xl leading-[1.6] text-[#FAF8F4]/90"
          >
            {content.hero.subheadline}
          </motion.p>

          {/* Dual Action Bar */}
          <motion.div variants={heroItemVariants} className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('#donate')}
              className="inline-flex items-center justify-center rounded-full bg-[#D26628] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-colors duration-200 hover:bg-[#B8541D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C170]"
            >
              Support Our Work
            </button>

            <button
              type="button"
              onClick={() => onNavigate('#reflections')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Discover Our Mission</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Translucent Bottom Anchor Bar */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#0D241C]/30 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-6 py-3.5 sm:px-10 sm:py-4">
          <p className="font-editorial italic text-[14px] sm:text-[15px] text-[#FAF8F4]/90">
            {content.hero.scriptureQuote}
          </p>

          <button
            type="button"
            onClick={() => onNavigate('#reflections')}
            className="hidden sm:inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF8F4]/80 hover:text-white transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-6 w-px bg-white/25 overflow-hidden" aria-hidden="true">
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: ['-100%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-3 w-full bg-[#E5C170]"
              />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
