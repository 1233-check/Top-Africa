import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CORE_VALUES, FOUNDERS, SITE_META } from '../data/content';

export function AboutFoundersSection() {
  const [expandedFounders, setExpandedFounders] = useState<Record<string, boolean>>({});
  const [activeValueIndex, setActiveValueIndex] = useState(0);

  const toggleFounder = (id: string) => {
    setExpandedFounders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeValue = CORE_VALUES[activeValueIndex];

  return (
    <section id="about" className="py-22 sm:py-30 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-24">
        {/* Our Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E5DFD3] pb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#D26628]">Our Story & Founders — Est. {SITE_META.establishedYear}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-normal text-[#163A2E] leading-[1.08]">
              Lasting peace requires <em className="italic">justice, dignity</em>, and opportunity for all.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[44ch]">
            Founded in Zimbabwe by Lance and Christina Muteyo, Trees of Peace Africa walks alongside children, women,
            and young people—addressing urgent needs while dismantling deeper inequalities.
          </p>
        </div>

        {/* Founders Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {FOUNDERS.map((founder) => {
            const isOpen = !!expandedFounders[founder.id];
            return (
              <article key={founder.id} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  <div className="sm:col-span-5 aspect-[3/3.6] rounded-xl bg-[#F1EDE4] overflow-hidden">
                    <img
                      src={founder.image.src}
                      alt={founder.image.alt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <div>
                      <p className="kicker text-[10px] text-[#D26628]">{founder.role}</p>
                      <h3 className="font-editorial text-3xl text-[#163A2E] mt-1">{founder.name}</h3>
                    </div>
                    <p className="text-sm text-[#525C57] leading-[1.68]">{founder.shortBio}</p>
                    <ul className="pt-2 divide-y divide-[#E5DFD3] border-t border-[#E5DFD3]">
                      {founder.highlights.map((item) => (
                        <li key={item} className="py-2 text-xs text-[#1A1D1B] leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Expandable Bio Drawer */}
                <div className="border-t border-[#E5DFD3] pt-3">
                  <button
                    type="button"
                    onClick={() => toggleFounder(founder.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 kicker text-[#163A2E] hover:text-[#D26628] transition-colors cursor-pointer"
                  >
                    <span>{isOpen ? 'Close Full Biography' : 'Read Full Biography'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      strokeWidth={1.6}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 space-y-3 text-sm text-[#525C57] leading-[1.72] max-w-[58ch]">
                          {founder.fullBio.map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>

        {/* 7 Core Values + Faith Anchor Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pt-6 border-t border-[#E5DFD3]">
          {/* Core Values Selector */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div>
              <p className="kicker text-[#D26628]">Our Seven Core Values</p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#163A2E] mt-2">
                Principles guiding every relationship
              </h3>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {CORE_VALUES.map((val, idx) => {
                  const isActive = idx === activeValueIndex;
                  return (
                    <button
                      key={val.id}
                      type="button"
                      onClick={() => setActiveValueIndex(idx)}
                      onMouseEnter={() => setActiveValueIndex(idx)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors cursor-pointer border ${
                        isActive
                          ? 'bg-[#163A2E] text-[#FAF8F4] border-[#163A2E]'
                          : 'bg-white text-[#1A1D1B] border-[#E5DFD3] hover:border-[#163A2E]/40'
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-60 mr-1.5 tabular-nums">{val.number}</span>
                      {val.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeValue.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="border-l-2 border-[#D26628] pl-5 py-1"
              >
                <p className="kicker text-[10px] text-[#D26628]">
                  {activeValue.number} — {activeValue.title}
                </p>
                <p className="mt-2 font-editorial text-xl sm:text-2xl text-[#163A2E] leading-snug">
                  {activeValue.definition}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Faith Anchor Pull-Quote */}
          <div className="lg:col-span-5 rounded-xl bg-[#163A2E] p-8 sm:p-10 text-[#FAF8F4] flex flex-col justify-between">
            <div className="space-y-5">
              <p className="kicker text-[#C89B3C]">Christian Foundation</p>

              <blockquote className="font-editorial italic text-2xl sm:text-[1.85rem] leading-[1.3] text-[#FAF8F4]">
                “Your kingdom come, your will be done, on earth as it is in heaven.”
              </blockquote>
              <p className="kicker text-[10px] text-[#C89B3C]">Matthew 6:10</p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FAF8F4]/15 space-y-2.5">
              <p className="text-sm text-[#FAF8F4]/80 leading-[1.68]">
                Rooted in Christian faith, we understand this prayer as an invitation to build communities where justice,
                dignity, and peace are experienced in everyday life.
              </p>
              <p className="font-editorial italic text-base text-[#C89B3C]">
                “Act justly, love mercy, and walk humbly with God.” — Micah 6:8
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
