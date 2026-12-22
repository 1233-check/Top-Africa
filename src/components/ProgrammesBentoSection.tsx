import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Plus, Sprout, X } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import type { BentoProgrammeCard } from '../data/siteContent';

interface ProgrammesBentoSectionProps {
  onPrivateInquire: (topic: string) => void;
}

export function ProgrammesBentoSection({ onPrivateInquire }: ProgrammesBentoSectionProps) {
  const { content } = useSiteContent();
  const [selectedCard, setSelectedCard] = useState<BentoProgrammeCard | null>(null);
  const [selectedSeedChoice, setSelectedSeedChoice] = useState<string>('1. Plant a Tree');

  useEffect(() => {
    if (!selectedCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedCard]);

  const handleOpenCard = (card: BentoProgrammeCard) => {
    if (card.seedPrompt?.choices.length) {
      setSelectedSeedChoice(card.seedPrompt.choices[0]);
    }
    setSelectedCard(card);
  };

  const handleInquireFromCard = (card: BentoProgrammeCard) => {
    const topic = card.seedPrompt ? `${card.title} (${selectedSeedChoice})` : card.title;
    setSelectedCard(null);
    onPrivateInquire(topic);
  };

  return (
    <section id="programmes" className="py-22 sm:py-30 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#E5DFD3] pb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#D26628]">{content.programmesAndCentre.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-normal text-[#163A2E] leading-[1.08]">
              {content.programmesAndCentre.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[44ch]">
            {content.programmesAndCentre.subtitle}
          </p>
        </div>

        {/* Clean Bento Grid of Expandable Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.programmesAndCentre.cards.map((card) => (
            <motion.article
              key={card.id}
              layoutId={`bento-card-${card.id}`}
              onClick={() => handleOpenCard(card)}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white/85 backdrop-blur-xs flex flex-col justify-between shadow-[0_14px_34px_-24px_rgba(22,58,46,0.22)] transition-shadow hover:shadow-[0_20px_44px_-20px_rgba(22,58,46,0.28)] ${
                card.featuredWide ? 'md:col-span-2' : ''
              }`}
            >
              {/* Clean Editorial Image */}
              <div className={`relative overflow-hidden bg-[#F1EDE4] ${card.featuredWide ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                {card.badgeText && (
                  <span className="absolute top-4 left-4 rounded-full border border-white/40 bg-[#163A2E]/85 px-3.5 py-1 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-md">
                    {card.badgeText}
                  </span>
                )}

                {/* Minimal Frosted-Glass Read More + Pill */}
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#FAF8F4]/80 px-3.5 py-1.5 text-xs font-semibold text-[#163A2E] backdrop-blur-md transition-colors group-hover:bg-[#FAF8F4]">
                  Read More <Plus className="h-3.5 w-3.5 text-[#D26628]" strokeWidth={2} />
                </span>
              </div>

              {/* Collapsed Copy — Title + 1-Sentence Hook */}
              <div className="p-6 space-y-2">
                <p className="kicker text-[10px] text-[#D26628]">{card.category}</p>
                <h3 className="font-editorial text-2xl text-[#163A2E] leading-snug">{card.title}</h3>
                <p className="text-sm text-[#525C57] leading-relaxed">{card.hook}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expanded Glassmorphic Overlay (Shared-element layoutId transition) */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
            {/* Dimmed & Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedCard(null)}
              className="fixed inset-0 bg-black/35 backdrop-blur-sm"
            />

            {/* Morphing Glassmorphic Card */}
            <motion.div
              layoutId={`bento-card-${selectedCard.id}`}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-white/40 bg-[#FAF8F4]/85 backdrop-blur-xl shadow-2xl"
            >
              {/* Image Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EDE4]">
                <img
                  src={selectedCard.imageSrc}
                  alt={selectedCard.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Close card"
                  className="absolute top-4 right-4 rounded-full border border-white/40 bg-[#FAF8F4]/85 p-2 text-[#163A2E] backdrop-blur-md hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>

                {selectedCard.badgeText && (
                  <span className="absolute bottom-4 left-6 rounded-full border border-white/40 bg-[#163A2E]/85 px-3.5 py-1 text-xs font-medium text-[#FAF8F4] backdrop-blur-md">
                    {selectedCard.badgeText}
                  </span>
                )}
              </div>

              {/* Expanded Details */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="kicker text-[10px] text-[#D26628]">{selectedCard.category}</p>
                  <h3 className="font-editorial text-3xl text-[#163A2E] mt-1 leading-tight">
                    {selectedCard.title}
                  </h3>
                  <p className="mt-3 text-base text-[#1A1D1B]/90 leading-[1.7]">{selectedCard.description}</p>
                </div>

                {/* Scannable Bullets */}
                <ul className="divide-y divide-[#163A2E]/10 border-y border-[#163A2E]/12">
                  {selectedCard.bullets.map((bullet) => (
                    <li key={bullet} className="py-3 flex items-baseline gap-3 text-sm sm:text-[15px] text-[#1A1D1B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D26628] shrink-0 translate-y-[-2px]" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Special Interactive Prompt for Environmental Activism & Water Justice */}
                {selectedCard.seedPrompt && (
                  <div className="rounded-2xl border border-[#163A2E]/15 bg-white/65 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-[#163A2E]">
                      <Sprout className="h-4 w-4 text-[#D26628]" strokeWidth={1.7} />
                      <p className="font-editorial text-lg font-normal">{selectedCard.seedPrompt.promptLabel}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedCard.seedPrompt.choices.map((choice) => {
                        const isPicked = selectedSeedChoice === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setSelectedSeedChoice(choice)}
                            className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                              isPicked
                                ? 'border-[#163A2E] bg-[#163A2E] text-[#FAF8F4]'
                                : 'border-[#E5DFD3] bg-white text-[#163A2E] hover:border-[#163A2E]/40'
                            }`}
                          >
                            <span>{choice}</span>
                            {isPicked && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Private Inquiry CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#525C57]">
                    No online payment tiers — connect privately to explore this work.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleInquireFromCard(selectedCard)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D] cursor-pointer"
                  >
                    Inquire Privately
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
