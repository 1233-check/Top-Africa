import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Check,
  Copy,
  Globe2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_META, SUPPORT_CAUSES, WAYS_TO_GET_INVOLVED } from '../data/content';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface DonateSectionProps {
  selectedCauseId: string;
  onSelectCause: (id: string) => void;
  onOpenDonate: () => void;
}

const CAUSE_ICONS: Record<string, typeof GraduationCap> = {
  'support-education': GraduationCap,
  'support-women': Sparkles,
  'support-centre': Building2,
  'support-peace': Scale,
  'support-ministry': HeartHandshake,
};

export function DonateSection({ selectedCauseId, onSelectCause, onOpenDonate }: DonateSectionProps) {
  const [selectedWay, setSelectedWay] = useState<string>(WAYS_TO_GET_INVOLVED[0]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeCause = SUPPORT_CAUSES.find((c) => c.id === selectedCauseId) ?? SUPPORT_CAUSES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard API fallback ignored if denied
    }
  };

  const mailtoSubject = encodeURIComponent(`TOP Africa Partnership: ${activeCause.title} (${selectedWay})`);
  const mailtoBody = encodeURIComponent(
    `Hello Trees of Peace Africa team,\n\nI would like to connect regarding:\n- Area of Support: ${activeCause.title}\n- Way to Get Involved: ${selectedWay}\n\nPlease share verified giving details or next steps.\n`
  );

  return (
    <section id="donate" className="py-22 sm:py-30 bg-[#F1EDE4] border-y border-[#E5DFD3]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-12">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#163A2E]/15">
          <div className="lg:col-span-7 space-y-3">
            <p className="kicker text-[#D26628]">Donate & Get Involved</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-normal text-[#163A2E] leading-[1.08]">
              Choose where you want to <em className="italic">plant seeds</em> of peace.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-[#525C57] leading-[1.7] max-w-[44ch]">
            Contributions are directed transparently toward your designated programme or general ministry needs in line
            with the agreed purpose of every gift.
          </p>
        </div>

        {/* Interactive 5-Cause Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SUPPORT_CAUSES.map((cause) => {
            const Icon = CAUSE_ICONS[cause.id] ?? HeartHandshake;
            const isSelected = cause.id === activeCause.id;
            return (
              <motion.button
                key={cause.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectCause(cause.id)}
                className={`text-left rounded-xl border p-5 flex flex-col justify-between gap-5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#D26628] bg-white shadow-[0_14px_30px_-20px_rgba(210,102,40,0.45)] ring-1 ring-[#D26628]/35'
                    : 'border-[#E5DFD3] bg-[#FAF8F4] hover:bg-white hover:border-[#163A2E]/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      className={`h-5 w-5 ${isSelected ? 'text-[#D26628]' : 'text-[#163A2E]/75'}`}
                      strokeWidth={1.5}
                    />
                    {isSelected && (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#D26628] text-white">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-editorial text-xl text-[#163A2E] leading-snug">{cause.title}</h3>
                  <p className="mt-2 text-xs text-[#525C57] leading-relaxed">{cause.summary}</p>
                </div>

                <p className="pt-3 border-t border-[#E5DFD3] text-[11px] font-medium text-[#163A2E]/80">
                  {cause.suggestedImpact}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Ways to Get Involved Strip */}
        <div className="border-y border-[#163A2E]/15 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="kicker text-[#D26628]">Ways to Get Involved</p>
            <p className="text-sm text-[#525C57] mt-0.5">Select how you would like to walk alongside TOP Africa:</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {WAYS_TO_GET_INVOLVED.map((way) => {
              const isWay = selectedWay === way;
              return (
                <button
                  key={way}
                  type="button"
                  onClick={() => setSelectedWay(way)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer border ${
                    isWay
                      ? 'bg-[#163A2E] text-[#FAF8F4] border-[#163A2E]'
                      : 'bg-[#FAF8F4] text-[#1A1D1B] border-[#E5DFD3] hover:border-[#163A2E]/40'
                  }`}
                >
                  {way}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accountability & Giving Info Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Verified Giving Instructions Placeholder */}
          <div className="lg:col-span-7 rounded-xl border border-[#E5DFD3] bg-white p-7 sm:p-9 flex flex-col justify-between gap-7">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2 kicker text-[#163A2E]">
                  <Globe2 className="h-4 w-4 text-[#D26628]" strokeWidth={1.6} />
                  Local & International Giving
                </span>
                <span className="font-editorial italic text-sm text-[#D26628]">
                  Designated: {activeCause.title}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl text-[#163A2E]">
                Verified donation channels & stewardship
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="border-t border-[#E5DFD3] pt-4 space-y-1.5">
                  <p className="kicker text-[10px] text-[#D26628]">Zimbabwe Local Giving</p>
                  <p className="font-editorial text-lg text-[#163A2E]">Bank & EcoCash Transfer Slot</p>
                  <p className="text-xs text-[#525C57] leading-relaxed">
                    Placeholder for verified Zimbabwe USD/ZWG bank account, branch code, and EcoCash merchant details
                    prior to public launch.
                  </p>
                </div>

                <div className="border-t border-[#E5DFD3] pt-4 space-y-1.5">
                  <p className="kicker text-[10px] text-[#D26628]">International Partners</p>
                  <p className="font-editorial text-lg text-[#163A2E]">SWIFT / Wire & Online Giving</p>
                  <p className="text-xs text-[#525C57] leading-relaxed">
                    Placeholder for SWIFT/BIC wire transfer instructions, fiscal sponsorship links, or verified online
                    giving gateway.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-[#E5DFD3] pt-5">
              <ShieldCheck className="h-5 w-5 text-[#163A2E] shrink-0 mt-0.5" strokeWidth={1.5} />
              <p className="text-xs sm:text-sm text-[#525C57] leading-relaxed">
                <strong className="font-semibold text-[#163A2E]">Stewardship Commitment:</strong> Every gift is
                accounted for and applied strictly to the designated programme or organisational priority you select.
              </p>
            </div>
          </div>

          {/* Direct Donation Enquiry Contact Card */}
          <div className="lg:col-span-5 rounded-xl bg-[#163A2E] p-7 sm:p-9 text-[#FAF8F4] flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <p className="kicker text-[#C89B3C]">Direct Giving & Partnership Desk</p>
              <h3 className="font-editorial text-3xl text-[#FAF8F4] leading-tight">{activeCause.title}</h3>
              <p className="text-sm text-[#FAF8F4]/78 leading-[1.68]">
                Connect directly with our Harare team to receive verified transfer details, discuss institutional
                grants, or arrange a site visit.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between gap-2 border-b border-[#FAF8F4]/15 pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Mail className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                    <a
                      href={`mailto:${SITE_META.contact.email}`}
                      className="text-xs sm:text-sm text-[#FAF8F4] truncate hover:underline"
                    >
                      {SITE_META.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#FAF8F4]/25 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#FAF8F4] hover:bg-[#FAF8F4]/10 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="h-3 w-3 text-[#C89B3C]" /> : <Copy className="h-3 w-3" />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <a
                  href={SITE_META.contact.phoneHref}
                  className="flex items-center gap-2.5 border-b border-[#FAF8F4]/15 pb-3 text-xs sm:text-sm text-[#FAF8F4] hover:text-[#C89B3C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span className="tabular-nums">{SITE_META.contact.phone}</span>
                </a>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <a
                  href={SITE_META.contact.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow Trees of Peace Africa on Instagram"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 transition-colors hover:border-[#C89B3C] hover:bg-[#FAF8F4]/10 hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_META.contact.facebookHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow Trees of Peace Africa on Facebook"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 transition-colors hover:border-[#C89B3C] hover:bg-[#FAF8F4]/10 hover:text-white"
                >
                  <FacebookIcon className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>Facebook</span>
                </a>
                <a
                  href={SITE_META.contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Message Trees of Peace Africa on WhatsApp"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 transition-colors hover:border-[#C89B3C] hover:bg-[#FAF8F4]/10 hover:text-white"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#C89B3C]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onOpenDonate}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D] cursor-pointer"
              >
                <Heart className="h-4 w-4" strokeWidth={1.8} />
                Donate Now
              </button>
              <a
                href={`mailto:${SITE_META.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F4]/30 px-5 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4] hover:text-[#163A2E]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
                Enquire
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
