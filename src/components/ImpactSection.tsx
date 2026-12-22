import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useSiteContent } from '../data/contentStore';

function AnimatedAnnualMetric({
  numericValue,
  rangeDisplay,
  triggered,
}: {
  numericValue: number;
  rangeDisplay?: string;
  triggered: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [displayCount, setDisplayCount] = useState(prefersReducedMotion ? numericValue : 0);
  const [finished, setFinished] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (!triggered) return;
    if (prefersReducedMotion) {
      setDisplayCount(numericValue);
      setFinished(true);
      return;
    }

    const controls = animate(0, numericValue, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplayCount(Math.round(latest));
      },
      onComplete() {
        setFinished(true);
      },
    });
    return () => controls.stop();
  }, [triggered, numericValue, prefersReducedMotion]);

  if (finished && rangeDisplay) {
    return <span className="tabular-nums">{rangeDisplay}</span>;
  }

  return <span className="tabular-nums">{displayCount.toLocaleString()}</span>;
}

export function ImpactSection() {
  const { content } = useSiteContent();
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section id="impact" className="bg-[#163A2E] py-20 sm:py-28 text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#C89B3C]">{content.impact.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.08] text-[#FAF8F4]">
              {content.impact.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-[44ch] text-[15px] text-[#FAF8F4]/78 leading-[1.7]">
            {content.impact.subtitle}
          </p>
        </div>

        {/* 4 Verified Annual Figures — Architectural Hairline Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {content.impact.metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#FAF8F4]/20 pt-6"
            >
              <p className="font-editorial text-5xl sm:text-[3.75rem] font-light leading-none tracking-[-0.03em] text-[#FAF8F4]">
                <AnimatedAnnualMetric
                  numericValue={metric.numericValue}
                  rangeDisplay={metric.rangeDisplay}
                  triggered={gridInView}
                />
              </p>
              <h3 className="mt-4 font-sans text-[15px] font-semibold text-[#FAF8F4] leading-snug">
                {metric.label}
              </h3>
              <p className="mt-1.5 text-sm text-[#FAF8F4]/70 leading-relaxed">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
