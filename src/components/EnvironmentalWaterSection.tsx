import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Droplets, Mail, MessageCircle, Plus, Trees, X } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import { MEDIA_ASSETS } from '../data/media';

interface SeedCard {
  id: string;
  tag: string;
  title: string;
  hook: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  emailSubject: string;
  whatsappText: string;
}

const SEED_CARDS: SeedCard[] = [
  {
    id: 'plant-a-tree',
    tag: 'Reforestation • Every December',
    title: 'Plant a Tree',
    hook: 'Supporting our annual reforestation drive—200 trees planted every December.',
    imageSrc: MEDIA_ASSETS.environmentalModule.treePlanting,
    imageAlt: 'Zimbabwean students kneeling together to plant indigenous tree saplings',
    description:
      'Every December, students, neighbours, and local leaders gather across Harare and surrounding communities to plant 200 young trees—restoring local ecosystems, protecting soil health, and cultivating shared responsibility for creation.',
    highlights: [
      'Community-led reforestation with 200 trees planted every December',
      'Environmental stewardship and youth creation-care education',
      'Strengthening long-term climate resilience across Zimbabwe',
    ],
    ctaLabel: 'Contact Us Privately to Participate',
    emailSubject: 'Plant a Tree — Annual Reforestation Inquiry',
    whatsappText: 'Hello Lance, I would like to learn more about participating in the annual tree planting drive.',
  },
  {
    id: 'sponsor-water-well',
    tag: 'Clean Drinking Water',
    title: 'Sponsor a Water Well',
    hook: 'Building water wells for clean, safe drinking water and long-term community resilience.',
    imageSrc: MEDIA_ASSETS.environmentalModule.waterWell,
    imageAlt: 'Community members caring for trees beside a clean community water pump in Zimbabwe',
    description:
      'Reliable access to clean, safe drinking water transforms daily life—protecting children’s health, easing household burdens, and anchoring resilient, community-owned water infrastructure.',
    highlights: [
      'Expanding clean, safe drinking water access for vulnerable households',
      'Community awareness and stewardship in water conservation',
      'Locally owned water infrastructure built for generational reliability',
    ],
    ctaLabel: 'Contact Us Privately to Sponsor',
    emailSubject: 'Sponsor a Water Well — Clean Water Inquiry',
    whatsappText: 'Hello Lance, I would like to connect privately about sponsoring a clean drinking water well.',
  },
];

export function EnvironmentalWaterSection() {
  const { content } = useSiteContent();
  const [selectedCard, setSelectedCard] = useState<SeedCard | null>(null);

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

  return (
    <section id="plant-seeds" className="py-20 sm:py-28 bg-[#FAF8F4] border-t border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#E5DFD3] pb-10"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#D26628]">ENVIRONMENTAL &amp; WATER JUSTICE</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-normal text-[#163A2E] leading-[1.08]">
              Choose Where You Want to Plant Seeds
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[46ch]">
            Caring for creation and expanding clean water access alongside local communities across Zimbabwe.
          </p>
        </motion.div>

        {/* Interactive 2-Card Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SEED_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              layoutId={`seed-card-${card.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedCard(card)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4]/85 backdrop-blur-xs shadow-[0_14px_34px_-24px_rgba(22,58,46,0.2)] hover:bg-white transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F1EDE4]">
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[#FAF8F4]/85 px-3.5 py-1.5 text-xs font-semibold text-[#163A2E] backdrop-blur-md">
                  Read More <Plus className="h-3.5 w-3.5 text-[#D26628]" strokeWidth={2} />
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[#D26628]">
                  {card.id === 'plant-a-tree' ? (
                    <Trees className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Droplets className="h-4 w-4" strokeWidth={1.6} />
                  )}
                  <span className="kicker text-[10px]">{card.tag}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-[1.75rem] text-[#163A2E] leading-snug">{card.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#525C57] leading-relaxed">{card.hook}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Expanded Glassmorphic Overlay */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedCard(null)}
              className="fixed inset-0 bg-black/35 backdrop-blur-sm"
            />

            <motion.div
              layoutId={`seed-card-${selectedCard.id}`}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-white/40 bg-[#FAF8F4]/85 backdrop-blur-xl shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F1EDE4]">
                <img src={selectedCard.imageSrc} alt={selectedCard.imageAlt} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  aria-label="Close card"
                  className="absolute top-4 right-4 rounded-full border border-white/40 bg-[#FAF8F4]/85 p-2 text-[#163A2E] backdrop-blur-md hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="kicker text-[10px] text-[#D26628]">{selectedCard.tag}</p>
                  <h3 className="font-editorial text-3xl text-[#163A2E] mt-1">{selectedCard.title}</h3>
                  <p className="mt-3 text-base text-[#1A1D1B]/90 leading-[1.7]">{selectedCard.description}</p>
                </div>

                <ul className="divide-y divide-[#163A2E]/10 border-y border-[#163A2E]/12">
                  {selectedCard.highlights.map((item) => (
                    <li key={item} className="py-3 flex items-baseline gap-3 text-sm sm:text-[15px] text-[#1A1D1B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D26628] shrink-0 translate-y-[-2px]" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#163A2E]">
                    {selectedCard.ctaLabel}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`${content.meta.whatsappUrl}?text=${encodeURIComponent(selectedCard.whatsappText)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#163A2E] px-6 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#102B22]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C89B3C]" strokeWidth={1.8} />
                      WhatsApp Privately
                    </a>
                    <a
                      href={`mailto:${content.meta.email}?subject=${encodeURIComponent(selectedCard.emailSubject)}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D]"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                      Email Privately
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
