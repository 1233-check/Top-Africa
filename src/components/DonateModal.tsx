import { useState } from 'react';
import { Check, CheckCircle2, Heart, Mail, ShieldCheck } from 'lucide-react';
import { SITE_META, SUPPORT_CAUSES } from '../data/content';
import { Modal } from './Modal';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
  selectedCauseId: string;
  onSelectCause: (id: string) => void;
}

const PRESET_AMOUNTS = [25, 50, 100, 250];

type GivingMethod = 'local' | 'international' | 'enquiry';

export function DonateModal({ open, onClose, selectedCauseId, onSelectCause }: DonateModalProps) {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [method, setMethod] = useState<GivingMethod>('international');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const effectiveAmount = customAmount.trim() ? Number(customAmount) || 0 : amount;
  const activeCause = SUPPORT_CAUSES.find((c) => c.id === selectedCauseId) ?? SUPPORT_CAUSES[0];

  const handleConfirmPledge = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const mailtoSubject = encodeURIComponent(
    `Donation Pledge (${frequency === 'monthly' ? 'Monthly' : 'One-Time'} $${effectiveAmount}): ${activeCause.title}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Trees of Peace Africa team,\n\nI would like to complete a ${
      frequency === 'monthly' ? 'monthly' : 'one-time'
    } contribution:\n- Amount: $${effectiveAmount} USD\n- Designated Programme: ${activeCause.title}\n- Preferred Channel: ${
      method === 'local'
        ? 'Zimbabwe Local Bank / EcoCash'
        : method === 'international'
        ? 'International Wire / SWIFT'
        : 'Direct Giving Guidance'
    }${donorName ? `\n- Name: ${donorName}` : ''}${donorEmail ? `\n- Email: ${donorEmail}` : ''}\n\nPlease share the verified account / transfer details.\n`
  );

  return (
    <Modal
      open={open}
      onClose={resetAndClose}
      eyebrow="Trees of Peace Africa — Stewardship & Giving"
      title="Make a Donation"
      maxWidthClass="max-w-xl"
    >
      {submitted ? (
        <div className="space-y-6 py-2">
          <div className="flex items-start gap-3.5 rounded-xl border border-[#163A2E]/20 bg-[#F1EDE4]/80 p-5">
            <CheckCircle2 className="h-6 w-6 text-[#163A2E] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div className="space-y-1.5">
              <h4 className="font-editorial text-2xl text-[#163A2E]">Thank you for your generosity</h4>
              <p className="text-sm text-[#525C57] leading-relaxed">
                Your {frequency === 'monthly' ? 'monthly' : 'one-time'} pledge of{' '}
                <strong className="text-[#163A2E]">${effectiveAmount} USD</strong> for{' '}
                <strong className="text-[#163A2E]">{activeCause.title}</strong> is ready to complete.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DFD3] bg-white p-5 space-y-2.5 text-sm text-[#525C57]">
            <p className="kicker text-[10px] text-[#D26628]">Next Step — Complete Transfer</p>
            <p className="leading-relaxed">
              Send your pledge confirmation directly to our Harare stewardship desk to receive verified bank, EcoCash, or
              SWIFT details immediately:
            </p>
            <p className="font-medium text-[#163A2E]">
              {SITE_META.contact.email} • {SITE_META.contact.phone}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="rounded-full border border-[#E5DFD3] px-5 py-2.5 text-xs font-semibold text-[#525C57] hover:border-[#163A2E] hover:text-[#163A2E] cursor-pointer"
            >
              Edit Details
            </button>
            <a
              href={`mailto:${SITE_META.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#D26628] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#BA561D]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Send Pledge via Email
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleConfirmPledge} className="space-y-4">
          {/* Frequency Toggle */}
          <div className="grid grid-cols-2 gap-2 rounded-full border border-[#E5DFD3] bg-white p-1">
            <button
              type="button"
              onClick={() => setFrequency('one-time')}
              className={`rounded-full py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                frequency === 'one-time' ? 'bg-[#163A2E] text-[#FAF8F4]' : 'text-[#525C57] hover:text-[#163A2E]'
              }`}
            >
              One-Time Gift
            </button>
            <button
              type="button"
              onClick={() => setFrequency('monthly')}
              className={`rounded-full py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                frequency === 'monthly' ? 'bg-[#163A2E] text-[#FAF8F4]' : 'text-[#525C57] hover:text-[#163A2E]'
              }`}
            >
              Monthly Partner
            </button>
          </div>

          {/* Amount Presets */}
          <div className="space-y-2">
            <label className="kicker text-[10px] text-[#525C57] block">Select Amount (USD)</label>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_AMOUNTS.map((preset) => {
                const isSelected = !customAmount && amount === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(preset);
                      setCustomAmount('');
                    }}
                    className={`rounded-xl border py-2 text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#D26628] bg-[#D26628]/10 text-[#D26628]'
                        : 'border-[#E5DFD3] bg-white text-[#163A2E] hover:border-[#163A2E]/40'
                    }`}
                  >
                    ${preset}
                  </button>
                );
              })}
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#525C57]">$</span>
              <input
                type="number"
                min={1}
                step="1"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Or enter custom amount (USD)"
                aria-label="Custom donation amount in USD"
                className="w-full rounded-xl border border-[#E5DFD3] bg-white pl-8 pr-4 py-2 text-sm text-[#1A1D1B] placeholder:text-[#525C57]/60 focus:border-[#163A2E] focus:outline-none"
              />
            </div>
          </div>

          {/* Designated Cause */}
          <div className="space-y-1.5">
            <label htmlFor="donate-cause-select" className="kicker text-[10px] text-[#525C57] block">
              Designate Your Gift
            </label>
            <select
              id="donate-cause-select"
              value={selectedCauseId}
              onChange={(e) => onSelectCause(e.target.value)}
              className="w-full rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2 text-sm text-[#163A2E] font-medium focus:border-[#163A2E] focus:outline-none"
            >
              {SUPPORT_CAUSES.map((cause) => (
                <option key={cause.id} value={cause.id}>
                  {cause.title}
                </option>
              ))}
            </select>
          </div>

          {/* Giving Method */}
          <div className="space-y-1.5">
            <span className="kicker text-[10px] text-[#525C57] block">Preferred Channel</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'international', label: 'International Wire' },
                { id: 'local', label: 'Zimbabwe / EcoCash' },
                { id: 'enquiry', label: 'Request Guidance' },
              ].map((opt) => {
                const active = method === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMethod(opt.id as GivingMethod)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#163A2E] bg-[#163A2E] text-[#FAF8F4]'
                        : 'border-[#E5DFD3] bg-white text-[#525C57] hover:border-[#163A2E]/40'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" strokeWidth={2.2} />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Donor Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Your name (optional)"
              aria-label="Your name"
              className="rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2 text-sm text-[#1A1D1B] placeholder:text-[#525C57]/60 focus:border-[#163A2E] focus:outline-none"
            />
            <input
              type="email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder="Email for receipt (optional)"
              aria-label="Your email address"
              className="rounded-xl border border-[#E5DFD3] bg-white px-3.5 py-2 text-sm text-[#1A1D1B] placeholder:text-[#525C57]/60 focus:border-[#163A2E] focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#525C57] border-t border-[#E5DFD3] pt-3">
            <ShieldCheck className="h-4 w-4 text-[#163A2E] shrink-0 mt-0.5" strokeWidth={1.6} />
            <p className="leading-relaxed">
              100% of your designated gift supports TOP Africa’s verified programmes and Community Centre in Harare.
            </p>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D26628] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BA561D] cursor-pointer"
          >
            <Heart className="h-4 w-4" strokeWidth={1.75} />
            Donate ${effectiveAmount || 0} {frequency === 'monthly' ? '/ month' : 'Now'}
          </button>
        </form>
      )}
    </Modal>
  );
}
