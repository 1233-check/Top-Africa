import { motion } from 'framer-motion';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';

export function InternationalMinistriesSection() {
  const { content } = useSiteContent();

  return (
    <section id="international-ministries" className="py-20 sm:py-26 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl bg-[#FAF8F4]/80 backdrop-blur-md border border-[#E5DFD3] p-7 sm:p-11 lg:p-12 shadow-[0_20px_50px_-30px_rgba(22,58,46,0.16)] space-y-8"
        >
          {/* Top Independence Statement & Section Title */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#E5DFD3] pb-8">
            <div className="lg:col-span-6 space-y-2.5">
              <p className="kicker text-[#D26628]">Who Walks Alongside Us</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#163A2E] leading-[1.1]">
                Strategic Mission Partner
              </h2>
            </div>
            <p className="lg:col-span-6 border-l-2 border-[#C89B3C] pl-5 font-editorial italic text-lg sm:text-xl text-[#163A2E] leading-relaxed">
              “Trees of Peace Africa is an independent, African-led ministry with its own leadership, identity, and
              vision—walking alongside trusted international partners.”
            </p>
          </div>

          {/* Dedicated IM Spotlight & 501(c)(3) Micro-Guide */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: IM Description */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#163A2E]">
                <Globe2 className="h-4 w-4 text-[#D26628]" strokeWidth={1.6} />
                <span className="kicker text-[10px] text-[#525C57]">
                  UNITED STATES OF AMERICA • STRATEGIC MISSION PARTNER
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-[2.2rem] font-normal text-[#163A2E] leading-tight">
                International Ministries (IM)
              </h3>

              <p className="text-base text-[#525C57] leading-[1.72] max-w-[58ch]">
                International Ministries—also known as the American Baptist Foreign Mission Society—is a strategic
                mission partner supporting cross-cultural Christian ministry, peacebuilding, justice, and abundant life
                for all creation. Lance and Christina Muteyo serve as Associate Global Servants in peace and justice
                with International Ministries (appointed in 2019).
              </p>
            </div>

            {/* Right: 2-Step US 501(c)(3) Micro-Guide Callout Box */}
            <div className="lg:col-span-5 rounded-2xl border border-[#E5DFD3] bg-[#F1EDE4]/85 p-6 sm:p-7 space-y-5">
              <div>
                <p className="kicker text-[10px] text-[#D26628]">US 501(c)(3) Tax-Deductible Giving</p>
                <h4 className="font-editorial text-xl text-[#163A2E] mt-1">How to give through IM</h4>
              </div>

              <ol className="space-y-3 text-sm text-[#1A1D1B]">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#163A2E] font-mono text-[11px] font-semibold text-[#FAF8F4]">
                    1
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    Visit the official International Ministries giving portal.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#163A2E] font-mono text-[11px] font-semibold text-[#FAF8F4]">
                    2
                  </span>
                  <span className="leading-relaxed pt-0.5">
                    Select <strong className="font-semibold text-[#163A2E]">“Muteyo Christina and Lance”</strong> to
                    direct your support to our ministry in Zimbabwe.
                  </span>
                </li>
              </ol>

              <a
                href={content.donate.internationalMinistries.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D]"
              >
                Give via International Ministries
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
