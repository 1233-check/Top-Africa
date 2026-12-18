import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Handshake, Mail } from 'lucide-react';
import { NEWS_UPDATES, PARTNER_SLOTS, SITE_META, type UpdateArticle } from '../data/content';
import { Modal } from './Modal';

const PARTNERSHIP_AREAS = [
  'Educational equity',
  "Women's economic empowerment",
  'Peacebuilding and conflict transformation',
  'Community development',
  'Institutional capacity building',
  'Research, training and advocacy',
];

export function PartnersAndUpdatesSection() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<UpdateArticle | null>(null);

  return (
    <section id="updates" className="py-22 sm:py-30 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-24">
        {/* Our Partners Strip */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5DFD3] pb-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="kicker text-[#D26628]">Our Partners</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#163A2E] leading-tight">
                Working together for <em className="italic">peace and justice</em>.
              </h2>
              <p className="text-sm sm:text-base text-[#525C57] leading-relaxed">
                We collaborate with churches, faith-based organisations, development institutions, foundations, and
                community groups.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPartnerModalOpen(true)}
              className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 rounded-full border border-[#163A2E] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#163A2E] transition-colors hover:bg-[#163A2E] hover:text-[#FAF8F4] cursor-pointer"
            >
              <Handshake className="h-4 w-4 text-[#D26628]" strokeWidth={1.6} />
              Become a Partner
            </button>
          </div>

          {/* Monochrome-to-Color Partner Logo Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PARTNER_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="group border-t border-dashed border-[#D8D0C1] pt-5 transition-colors hover:border-[#163A2E]"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1EDE4] text-[#525C57] grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:bg-[#D26628]/10 group-hover:text-[#D26628]">
                    <Handshake className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <span className="kicker text-[10px] text-[#525C57] group-hover:text-[#163A2E]">{slot.category}</span>
                </div>
                <h3 className="font-editorial text-xl text-[#525C57] transition-colors group-hover:text-[#163A2E]">
                  {slot.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#525C57]/85 leading-relaxed">{slot.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* News, Updates & Reports Grid */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5DFD3] pb-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="kicker text-[#D26628]">News, Updates & Reports</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#163A2E] leading-tight">
                Stay connected with our journey in Zimbabwe.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#525C57] max-w-sm leading-relaxed">
              Tailoring graduations, Community Centre progress, educational updates, newsletters, and annual reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_UPDATES.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#F1EDE4] mb-5">
                    <img
                      src={article.image.src}
                      alt={article.image.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                  </div>
                  <p className="kicker text-[10px] text-[#D26628] mb-2">
                    {article.category} — {article.date}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#163A2E] leading-snug group-hover:text-[#D26628] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#525C57] leading-[1.68]">{article.excerpt}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-5 inline-flex items-center gap-1.5 kicker text-[#163A2E] hover:text-[#D26628] cursor-pointer self-start border-b border-[#E5DFD3] pb-1"
                >
                  <span>Read Update</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Become a Partner Modal */}
      <Modal
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        eyebrow="Collaboration & Institutional Partnerships"
        title="Become a TOP Africa Partner"
      >
        <div className="space-y-5">
          <p className="text-sm text-[#525C57] leading-relaxed">
            We welcome churches, foundations, development agencies, and individuals who share our commitment to peace,
            justice, and human dignity. Partnerships can involve financial support, technical expertise, training,
            volunteering, or prayer.
          </p>

          <div>
            <p className="kicker text-[10px] text-[#D26628] mb-3">Partnership Focus Areas</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PARTNERSHIP_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 border-b border-[#E5DFD3] py-2 text-sm text-[#163A2E]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#D26628] shrink-0" strokeWidth={1.6} />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F1EDE4] border border-[#E5DFD3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#1A1D1B]">
              <p className="font-semibold text-[#163A2E]">Start a Partnership Conversation</p>
              <p className="text-[#525C57]">
                {SITE_META.contact.email} • {SITE_META.contact.phone}
              </p>
            </div>
            <a
              href={`mailto:${SITE_META.contact.email}?subject=${encodeURIComponent(
                'Partnership Inquiry — Trees of Peace Africa'
              )}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#BA561D]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Email Our Team
            </a>
          </div>
        </div>
      </Modal>

      {/* Update Article Reader Modal */}
      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        eyebrow={activeArticle ? `${activeArticle.category} — ${activeArticle.date}` : undefined}
        title={activeArticle?.title ?? ''}
      >
        {activeArticle && (
          <div className="space-y-5">
            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E5DFD3] bg-[#F1EDE4]">
              <img src={activeArticle.image.src} alt={activeArticle.image.alt} className="h-full w-full object-cover" />
            </div>
            <div className="space-y-3 text-sm sm:text-base text-[#525C57] leading-[1.72]">
              {activeArticle.body.map((para, i) => (
                <p key={i} className={para.startsWith('Client note:') ? 'text-xs font-medium text-[#D26628]' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
