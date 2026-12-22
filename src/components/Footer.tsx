import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteContent } from '../data/contentStore';
import { TopLogo } from './TopLogo';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenAdmin: () => void;
}

const FOOTER_LINKS = [
  { label: 'Reflections', href: '#reflections' },
  { label: 'About & Ubuntu', href: '#philosophy' },
  { label: 'Annual Impact', href: '#impact' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Leadership', href: '#founders' },
  { label: 'Get Involved', href: '#donate' },
];

export function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  const { content } = useSiteContent();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#163A2E] text-[#FAF8F4] pt-18 pb-10 border-t border-[#FAF8F4]/10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F4]/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <TopLogo inverted />
            <p className="text-sm text-[#FAF8F4]/78 leading-[1.68] max-w-sm">{content.footer.missionSummary}</p>
            <div className="inline-flex items-center gap-2 text-xs text-[#C89B3C]">
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>
                {content.meta.location} • Est. {content.meta.establishedYear}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Explore</p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-[#FAF8F4]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Private Contact & WhatsApp Only (No Facebook / Instagram) */}
          <div className="md:col-span-3 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Private Contact</p>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/85">
              <li>
                <a
                  href={`mailto:${content.meta.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span className="text-[13px] lg:whitespace-nowrap break-words">{content.meta.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${content.meta.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span className="tabular-nums">{content.meta.phone}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={content.meta.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/25 bg-[#102B22]/60 px-4 py-2 text-xs font-medium text-[#FAF8F4] hover:border-[#C89B3C] hover:bg-[#FAF8F4] hover:text-[#163A2E] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#C89B3C]" strokeWidth={1.7} />
                <span>Connect on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Prayer & Reflections Updates */}
          <div className="md:col-span-3 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Prayer & Field Updates</p>
            <p className="text-xs text-[#FAF8F4]/75 leading-relaxed">
              Join our private list for seasonal reflections, prayer requests, and Community Centre milestones.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-[#C89B3C]/40 bg-[#102B22] px-4 py-3 text-xs text-[#FAF8F4]">
                <CheckCircle2 className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.6} />
                <span>Thank you for joining our prayer & update list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for prayer and field updates
                </label>
                <div className="flex items-center rounded-full border border-[#FAF8F4]/20 bg-[#102B22]/80 p-1 focus-within:border-[#C89B3C]">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.org"
                    className="w-full bg-transparent px-3.5 py-2 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Join update list"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#D26628] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BA561D] cursor-pointer"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Visual Privacy Disclaimer */}
        <div className="py-5 border-b border-[#FAF8F4]/10">
          <p className="text-[11.5px] text-[#FAF8F4]/68 leading-relaxed">{content.footer.privacyDisclaimer}</p>
        </div>

        {/* Bottom Legal Bar + Subtle Admin Route Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF8F4]/60">
          <p>
            © {new Date().getFullYear()} {content.meta.brandName}. Founded {content.meta.establishedYear} in{' '}
            {content.meta.location}.
          </p>
          <div className="flex items-center gap-5">
            <span className="font-editorial italic text-sm text-[#FAF8F4]/78">
              “I have come that they may have life, and have it to the full.” — John 10:10
            </span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-[11px] uppercase tracking-wider text-[#FAF8F4]/45 hover:text-[#C89B3C] transition-colors cursor-pointer"
            >
              Content Editor
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
