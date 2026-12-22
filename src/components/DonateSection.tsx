import { useState } from 'react';
import { ArrowUpRight, Globe2, Mail, MessageCircle, Phone } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import { Modal } from './Modal';

interface DonateSectionProps {
  selectedTopic: string;
  onSelectTopic: (topic: string) => void;
  onNavigate: (href: string) => void;
}

export function DonateSection({ selectedTopic, onSelectTopic, onNavigate }: DonateSectionProps) {
  const { content } = useSiteContent();
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedWay, setSelectedWay] = useState<string>('Financial Contribution');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageNote, setMessageNote] = useState('');

  const handleOpenInquiry = (wayTitle: string) => {
    setSelectedWay(wayTitle);
    setInquiryOpen(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Trees of Peace Africa — ${selectedWay}${selectedTopic ? ` (${selectedTopic})` : ''}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Lance and Christina,\n\nI am reaching out privately regarding:\n- Interest: ${selectedWay}\n${
      selectedTopic ? `- Focus Area: ${selectedTopic}\n` : ''
    }${senderName ? `- Name: ${senderName}\n` : ''}${senderEmail ? `- Email: ${senderEmail}\n` : ''}${
      messageNote ? `\nMessage:\n${messageNote}\n` : '\nPlease share how we can connect or support your work.\n'
    }`
  );

  return (
    <section id="donate" className="py-22 sm:py-30 bg-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 space-y-12">
        {/* Heading + Dignified Private Support Clause */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E5DFD3] pb-10">
          <div className="lg:col-span-6 space-y-3">
            <p className="kicker text-[#D26628]">{content.donate.kicker}</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-normal text-[#163A2E] leading-[1.08]">
              {content.donate.heading}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="border-l-2 border-[#D26628] pl-5 font-editorial italic text-xl sm:text-[1.35rem] text-[#163A2E] leading-relaxed">
              “{content.donate.privateClause}”
            </p>
          </div>
        </div>

        {/* Working Get Involved Action Cards (No pricing tiers, no Stripe, no EcoCash) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.donate.getInvolvedOptions.map((option) => (
            <div
              key={option.id}
              className="rounded-2xl border border-[#E5DFD3] bg-white p-7 flex flex-col justify-between gap-6 shadow-[0_12px_32px_-24px_rgba(22,58,46,0.16)]"
            >
              <div className="space-y-2.5">
                <h3 className="font-editorial text-2xl text-[#163A2E]">{option.title}</h3>
                <p className="text-sm text-[#525C57] leading-[1.68]">{option.description}</p>
              </div>

              <button
                type="button"
                onClick={() => handleOpenInquiry(option.title)}
                className="self-start inline-flex items-center gap-2 rounded-full border border-[#163A2E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#163A2E] transition-colors hover:bg-[#163A2E] hover:text-[#FAF8F4] cursor-pointer"
              >
                {option.actionLabel}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          ))}
        </div>

        {/* Direct Bank Transfer (Private Request) + Direct WhatsApp Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Private Bank Transfer / Cross-Reference to IM */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E5DFD3] bg-[#F1EDE4]/70 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[#163A2E]">
                <Globe2 className="h-4 w-4 text-[#D26628]" strokeWidth={1.6} />
                <span className="kicker text-[10px]">Private Giving Channels</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl text-[#163A2E]">
                Direct International Bank Transfer (SWIFT / IBAN)
              </h3>

              <p className="text-sm sm:text-[15px] text-[#525C57] leading-[1.7]">
                {content.donate.internationalMinistries.swiftNote} To protect our stewardship channels, account
                details are shared privately upon request—never posted publicly.
              </p>

              <div className="rounded-xl border border-[#163A2E]/15 bg-white p-4">
                <p className="text-sm text-[#163A2E] leading-relaxed">
                  Seeking US <strong className="font-semibold">501(c)(3) tax-deductible giving</strong>?{' '}
                  <a
                    href="#international-ministries"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#international-ministries');
                    }}
                    className="font-semibold text-[#D26628] underline underline-offset-4 hover:text-[#B8541D]"
                  >
                    See the International Ministries portal guide above ↑
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenInquiry('International Bank Transfer (SWIFT/IBAN)')}
                className="inline-flex items-center gap-2 rounded-full bg-[#D26628] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8541D] cursor-pointer"
              >
                Request SWIFT / IBAN Privately
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Private Contact & Connect on WhatsApp */}
          <div className="lg:col-span-5 rounded-2xl bg-[#163A2E] p-7 sm:p-9 text-[#FAF8F4] flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <p className="kicker text-[#C89B3C]">Private Contact & Field Updates</p>
              <h3 className="font-editorial text-3xl text-[#FAF8F4] leading-tight">
                Message Lance directly in Harare.
              </h3>
              <p className="text-sm text-[#FAF8F4]/78 leading-[1.68]">
                Reach out privately for progress photos, programme updates, prayer requests, or direct bank transfer
                instructions.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${content.meta.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="flex items-center gap-2.5 border-b border-[#FAF8F4]/15 pb-3 text-xs sm:text-sm text-[#FAF8F4] hover:text-[#C89B3C] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span>{content.meta.email}</span>
                </a>
                <a
                  href={`tel:${content.meta.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 border-b border-[#FAF8F4]/15 pb-3 text-xs sm:text-sm text-[#FAF8F4] hover:text-[#C89B3C] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span className="tabular-nums">{content.meta.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={content.meta.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-6 py-3.5 text-sm font-semibold text-[#163A2E] transition-colors hover:bg-[#F1EDE4]"
              >
                <MessageCircle className="h-4 w-4 text-[#D26628]" strokeWidth={1.8} />
                Connect on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => handleOpenInquiry('Private Support Inquiry')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F4]/30 px-5 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#FAF8F4]/10 cursor-pointer"
              >
                Email Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Private Support & Get Involved Modal */}
      <Modal
        open={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        eyebrow="Private Support & Partnership"
        title={selectedWay}
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-5">
          <p className="text-sm text-[#525C57] leading-relaxed">{content.donate.privateClause}</p>

          <div className="space-y-3">
            <div>
              <label htmlFor="inquiry-topic" className="kicker text-[10px] text-[#525C57] block mb-1.5">
                Area of Interest (Optional)
              </label>
              <input
                id="inquiry-topic"
                type="text"
                value={selectedTopic}
                onChange={(e) => onSelectTopic(e.target.value)}
                placeholder="e.g., Community Centre, Tree Planting, Water Well, Educational Equity"
                className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#1A1D1B] focus:border-[#163A2E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#1A1D1B] focus:border-[#163A2E] focus:outline-none"
              />
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Your email"
                className="rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#1A1D1B] focus:border-[#163A2E] focus:outline-none"
              />
            </div>

            <textarea
              rows={3}
              value={messageNote}
              onChange={(e) => setMessageNote(e.target.value)}
              placeholder="Write a brief private note or request SWIFT/IBAN details..."
              aria-label="Your private note"
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2.5 text-sm text-[#1A1D1B] focus:border-[#163A2E] focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={`mailto:${content.meta.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BA561D]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Send Private Email
            </a>
            <a
              href={content.meta.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#163A2E] px-5 py-3 text-sm font-semibold text-[#163A2E] hover:bg-[#163A2E] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              WhatsApp Lance
            </a>
          </div>
        </div>
      </Modal>
    </section>
  );
}
