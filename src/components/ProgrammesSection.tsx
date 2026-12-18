import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROGRAMMES, type Programme } from '../data/content';

interface ProgrammesSectionProps {
  onSupportProgramme: (causeId: string) => void;
}

export function ProgrammesSection({ onSupportProgramme }: ProgrammesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedVision, setExpandedVision] = useState(false);

  const active: Programme = PROGRAMMES[activeIndex];

  return (
    <section id="programmes" className="py-22 sm:py-30 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[#E5DFD3]">
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#D26628]">Our Mission in Action</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-normal text-[#163A2E] leading-[1.08]">
              Five interconnected pillars addressing the <em className="italic">root causes</em> of poverty and conflict.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[44ch]">
            Explore how our programmes walk alongside children, women, and communities across Zimbabwe.
          </p>
        </div>

        {/* Mobile / Tablet Selector */}
        <div className="flex lg:hidden gap-2 overflow-x-auto py-5 border-b border-[#E5DFD3] snap-x">
          {PROGRAMMES.map((prog, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={prog.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setExpandedVision(false);
                }}
                className={`snap-start shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#163A2E] text-[#FAF8F4] border-[#163A2E]'
                    : 'bg-transparent text-[#525C57] border-[#E5DFD3] hover:border-[#163A2E]/40'
                }`}
              >
                <span className="font-mono text-[10px] mr-1.5 opacity-70">{prog.code}</span>
                {prog.title}
              </button>
            );
          })}
        </div>

        {/* Editorial Split-Screen Showcase */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Numbered Editorial Index (Desktop) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col lg:sticky lg:top-28 divide-y divide-[#E5DFD3] border-b border-[#E5DFD3]">
            {PROGRAMMES.map((prog, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setExpandedVision(false);
                  }}
                  className={`group text-left py-5 transition-all duration-200 cursor-pointer flex items-baseline justify-between gap-4 ${
                    isActive ? 'pl-4 border-l-2 border-l-[#D26628]' : 'pl-0 hover:pl-2'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isActive ? 'text-[#D26628]' : 'text-[#525C57]/60 group-hover:text-[#163A2E]'
                      }`}
                    >
                      {prog.code}
                    </span>
                    <span
                      className={`font-editorial text-[1.45rem] leading-snug transition-colors ${
                        isActive ? 'text-[#163A2E]' : 'text-[#525C57] group-hover:text-[#163A2E]'
                      }`}
                    >
                      {prog.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-all ${
                      isActive
                        ? 'text-[#D26628] opacity-100 translate-x-0'
                        : 'text-[#525C57] opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0'
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Magazine Feature Spread */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7"
              >
                {/* Clean Framed Photography */}
                <figure className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F1EDE4]">
                    <img
                      src={active.image.src}
                      alt={active.image.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="font-editorial italic text-[15px] text-[#D26628]">
                    “{active.tagline}”
                  </figcaption>
                </figure>

                {/* Editorial Body */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-editorial text-3xl sm:text-[2.25rem] font-normal text-[#163A2E] leading-tight">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-base sm:text-[17px] text-[#525C57] leading-[1.68] max-w-[54ch]">
                      {active.hook}
                    </p>
                  </div>

                  {/* Clean Hairline Focus List */}
                  <ul className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
                    {active.bullets.map((item) => (
                      <li key={item} className="py-3.5 flex items-baseline gap-3 text-[15px] text-[#1A1D1B]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D26628] shrink-0 translate-y-[-2px]" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions + Progressive Disclosure */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => setExpandedVision((v) => !v)}
                      className="text-left kicker text-[#525C57] hover:text-[#163A2E] cursor-pointer"
                    >
                      {expandedVision ? '− Hide Guiding Conviction' : '+ Read Guiding Conviction'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSupportProgramme(active.supportId)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D] cursor-pointer"
                    >
                      Support this Programme
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>

                  <AnimatePresence>
                    {expandedVision && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <blockquote className="border-l-2 border-[#C89B3C] pl-5 py-1 font-editorial italic text-lg text-[#163A2E] leading-relaxed">
                          “{active.visionNote}”
                        </blockquote>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
