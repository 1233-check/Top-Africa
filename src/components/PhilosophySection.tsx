import { useSiteContent } from '../data/contentStore';

export function PhilosophySection() {
  const { content } = useSiteContent();

  return (
    <section id="philosophy" className="py-20 sm:py-28 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Core Philosophy & Ubuntu Statement */}
          <div className="lg:col-span-7 space-y-6">
            <p className="kicker text-[#D26628]">{content.philosophy.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.95rem] font-normal text-[#163A2E] leading-[1.08]">
              {content.philosophy.heading}
            </h2>
            <p className="text-base sm:text-[17.5px] text-[#1A1D1B]/90 leading-[1.75] max-w-[60ch]">
              {content.philosophy.coreStatement}
            </p>
          </div>

          {/* John 10:10 & Ubuntu Editorial Anchor */}
          <div className="lg:col-span-5 rounded-2xl bg-[#163A2E] p-8 sm:p-10 text-[#FAF8F4] space-y-6">
            <p className="kicker text-[#C89B3C]">Scripture & Ubuntu Anchor</p>

            <blockquote className="font-editorial italic text-2xl sm:text-[1.85rem] leading-[1.3] text-[#FAF8F4]">
              {content.philosophy.scriptureVerse}
            </blockquote>

            <p className="kicker text-[11px] text-[#C89B3C]">— {content.philosophy.scriptureReference}</p>

            <div className="pt-5 border-t border-[#FAF8F4]/15">
              <p className="font-editorial italic text-lg text-[#FAF8F4]/90">{content.philosophy.ubuntuNote}</p>
              <p className="mt-1.5 text-xs text-[#FAF8F4]/70 leading-relaxed">
                Lasting change begins within communities—built together, owned locally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
