import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { ACCOUNTABILITY_REPORTS, IMPACT_STATS, type ReportItem } from '../data/content';
import { Modal } from './Modal';

function AnimatedCounter({
  value,
  suffix = '',
  triggered,
}: {
  value: number;
  suffix?: string;
  triggered: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!triggered) return;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [triggered, value, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactSection() {
  const [reportsOpen, setReportsOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.12 });

  return (
    <section id="impact" className="relative bg-[#163A2E] py-22 sm:py-30 text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
          <div className="lg:col-span-7 space-y-4">
            <p className="kicker text-[#C89B3C]">Impact at a Glance</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-normal leading-[1.08] tracking-[-0.025em] text-[#FAF8F4]">
              Lives strengthened through <em className="italic">patient</em>, community-rooted change.
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-[44ch] text-[15px] text-[#FAF8F4]/78 leading-[1.7]">
            We measure our impact not only through activities completed, but through opportunities created, livelihoods
            sustained, and communities transformed.
          </p>
        </div>

        {/* Architectural Hairline Metrics Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#FAF8F4]/20 pt-6"
            >
              <p className="font-editorial text-5xl sm:text-[3.65rem] font-light leading-none tracking-[-0.03em] text-[#FAF8F4]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} triggered={gridInView} />
              </p>
              <h3 className="mt-4 font-sans text-[15px] font-semibold text-[#FAF8F4]">{stat.label}</h3>
              <p className="mt-1.5 text-sm text-[#FAF8F4]/68 leading-relaxed max-w-[34ch]">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Quiet Editorial Accountability Strip */}
        <div className="mt-16 pt-8 border-t border-[#FAF8F4]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <p className="font-editorial text-xl text-[#FAF8F4]">Accountability & Learning</p>
            <p className="text-sm text-[#FAF8F4]/72 leading-relaxed">
              We evaluate outcomes openly and share annual reports, programme briefs, and stewardship records with our
              partners.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedReport(null);
              setReportsOpen(true);
            }}
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/30 bg-transparent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4] hover:text-[#163A2E] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
            Annual & Programme Reports
          </button>
        </div>
      </div>

      {/* Reports Modal */}
      <Modal
        open={reportsOpen}
        onClose={() => setReportsOpen(false)}
        eyebrow="Accountability & Stewardship"
        title="Annual & Programme Reports"
      >
        <p className="text-sm text-[#525C57] leading-relaxed mb-5">
          Trees of Peace Africa is committed to responsible stewardship and transparent reporting. Upload your PDF
          reports in <code className="text-xs font-mono text-[#163A2E]">src/data/content.ts</code> to link them
          directly here.
        </p>

        <div className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3]">
          {ACCOUNTABILITY_REPORTS.map((report) => {
            const isSelected = selectedReport?.id === report.id;
            return (
              <div key={report.id} className="py-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="kicker text-[10px] text-[#D26628] mb-1">
                      {report.category} — {report.period}
                    </p>
                    <h4 className="font-editorial text-xl text-[#163A2E]">{report.title}</h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedReport(isSelected ? null : report)}
                    className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full border border-[#E5DFD3] bg-white px-4 py-2 text-xs font-semibold text-[#163A2E] hover:border-[#163A2E] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5 text-[#D26628]" strokeWidth={1.6} />
                    {isSelected ? 'Hide Brief' : 'View Brief'}
                  </button>
                </div>

                {isSelected && (
                  <div className="mt-3 text-sm text-[#525C57] space-y-2 leading-relaxed">
                    <p>{report.summary}</p>
                    <p className="text-xs text-[#D26628]">
                      Status: {report.status} — Email lance.treesofpeace@gmail.com to request the current PDF.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Modal>
    </section>
  );
}
