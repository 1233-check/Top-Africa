import { motion } from 'framer-motion';
import { useSiteContent } from '../data/contentStore';

export function FoundersSection() {
  const { content } = useSiteContent();

  return (
    <section id="founders" className="py-22 sm:py-28 bg-[#F1EDE4] border-y border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#163A2E]/15 pb-10"
        >
          <div className="lg:col-span-7 space-y-2.5">
            <p className="kicker text-[#D26628]">{content.foundersSection.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-normal text-[#163A2E] leading-[1.08]">
              {content.foundersSection.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[46ch]">
            {content.foundersSection.subtitle}
          </p>
        </motion.div>

        {/* Strict 3-Line Bio Profiles with Credential Pill */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
          {content.foundersSection.founders.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
            >
              <div className="sm:col-span-5 aspect-[3/3.5] rounded-xl bg-[#FAF8F4] overflow-hidden border border-[#E5DFD3]">
                <img
                  src={founder.imageSrc}
                  alt={founder.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="sm:col-span-7 space-y-3.5">
                <div>
                  <p className="kicker text-[10px] text-[#D26628]">{founder.title}</p>
                  <h3 className="font-editorial text-3xl text-[#163A2E] mt-1">{founder.name}</h3>
                </div>

                {/* Refined Credential Pill */}
                <span className="inline-block rounded-full border border-[#C89B3C]/45 bg-[#FAF8F4] px-3.5 py-1.5 text-[11px] font-medium text-[#163A2E] leading-snug">
                  Appointed Associate Global Servants in Peace &amp; Justice with International Ministries (2019)
                </span>

                {/* Strict 3-line biography limit */}
                <p className="text-sm text-[#525C57] leading-[1.65] line-clamp-3">{founder.bioThreeLines}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
