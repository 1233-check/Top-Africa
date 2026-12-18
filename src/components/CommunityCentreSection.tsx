import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronDown, Clock, Compass } from 'lucide-react';
import { COMMUNITY_CENTRE } from '../data/content';

interface CommunityCentreSectionProps {
  onContribute: () => void;
}

export function CommunityCentreSection({ onContribute }: CommunityCentreSectionProps) {
  const [activePhase, setActivePhase] = useState(1);
  const [whyOpen, setWhyOpen] = useState(false);

  const selectedMilestone = COMMUNITY_CENTRE.milestones[activePhase];

  return (
    <section id="community-centre" className="py-22 sm:py-30 bg-[#F1EDE4] border-y border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Top Feature Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Clean Framed Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <figure className="space-y-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#FAF8F4]">
                <img
                  src={COMMUNITY_CENTRE.image.src}
                  alt={COMMUNITY_CENTRE.image.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between text-xs text-[#525C57]">
                <span className="font-editorial italic text-[13px] text-[#163A2E]/85">
                  Architectural vision for our inclusive campus in Harare.
                </span>
                <span className="kicker text-[10px] text-[#D26628]">Ongoing Capital Project</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Editorial Copy + 4 Hairline Pillars */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="kicker text-[#D26628]">Flagship Development — Harare, Zimbabwe</p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-normal text-[#163A2E] leading-[1.08]">
                The TOP Africa <em className="italic">Community Centre</em>
              </h2>
              <p className="text-base text-[#525C57] leading-[1.68]">{COMMUNITY_CENTRE.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
              {COMMUNITY_CENTRE.pillars.map((pillar) => (
                <div key={pillar.title} className="border-t border-[#163A2E]/20 pt-3.5">
                  <h3 className="font-editorial text-lg text-[#163A2E] leading-snug">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm text-[#525C57] leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

            {/* Progressive Disclosure */}
            <div className="border-y border-[#163A2E]/15 py-3.5">
              <button
                type="button"
                onClick={() => setWhyOpen((prev) => !prev)}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                aria-expanded={whyOpen}
              >
                <span className="font-editorial text-lg text-[#163A2E]">{COMMUNITY_CENTRE.whyItMattersTitle}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#D26628] transition-transform duration-200 ${whyOpen ? 'rotate-180' : ''}`}
                  strokeWidth={1.6}
                />
              </button>
              <AnimatePresence>
                {whyOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden pt-3 text-sm text-[#525C57] leading-[1.68]"
                  >
                    {COMMUNITY_CENTRE.whyItMattersBody}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <button
                type="button"
                onClick={onContribute}
                className="inline-flex items-center gap-2 rounded-full bg-[#D26628] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D] cursor-pointer"
              >
                Contribute to the Community Centre
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Construction Milestone Tracker */}
        <div className="mt-20 pt-12 border-t border-[#163A2E]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div>
              <p className="kicker text-[#D26628]">Construction & Development Tracker</p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#163A2E] mt-1.5">
                From foundation to full community launch
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#525C57]">Select a phase to view deliverables</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMMUNITY_CENTRE.milestones.map((m, idx) => {
              const isSelected = idx === activePhase;
              const isDone = m.status === 'Completed';
              const isInProgress = m.status === 'In Progress';
              return (
                <button
                  key={m.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`text-left border-t-2 pt-4 pb-2 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#D26628]'
                      : 'border-[#E5DFD3] hover:border-[#163A2E]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#525C57] tabular-nums">
                      {m.phase}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                        isDone ? 'text-[#163A2E]' : isInProgress ? 'text-[#D26628]' : 'text-[#525C57]'
                      }`}
                    >
                      {isDone && <Check className="h-3 w-3" strokeWidth={2} />}
                      {isInProgress && <Compass className="h-3 w-3" strokeWidth={2} />}
                      {!isDone && !isInProgress && <Clock className="h-3 w-3" strokeWidth={2} />}
                      {m.status}
                    </span>
                  </div>
                  <p className={`mt-2 font-editorial text-xl ${isSelected ? 'text-[#163A2E]' : 'text-[#525C57]'}`}>
                    {m.title}
                  </p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMilestone.phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="mt-6 rounded-xl bg-[#FAF8F4] border border-[#E5DFD3] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <p className="max-w-xl text-sm sm:text-[15px] text-[#1A1D1B] leading-relaxed">
                {selectedMilestone.description}
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#163A2E]">
                {selectedMilestone.deliverables.map((d) => (
                  <li key={d} className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D26628]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
