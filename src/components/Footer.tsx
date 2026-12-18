import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/content';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { TopLogo } from './TopLogo';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenDonate: () => void;
}

export function Footer({ onNavigate, onOpenDonate }: FooterProps) {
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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF8F4]/15">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <TopLogo inverted />
            <p className="text-sm text-[#FAF8F4]/78 leading-[1.68] max-w-sm">
              A Christian peace, justice, and community development organisation equipping children, women, and
              communities across Zimbabwe to flourish in dignity.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-[#C89B3C]">
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span>
                {SITE_META.location} — {SITE_META.registration}
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Explore</p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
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
              <li>
                <button
                  type="button"
                  onClick={onOpenDonate}
                  className="inline-flex items-center gap-1.5 text-[#D26628] font-semibold hover:underline cursor-pointer"
                >
                  <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Donate Now
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Social */}
          <div className="md:col-span-3 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Connect</p>
            <ul className="space-y-2.5 text-sm text-[#FAF8F4]/85">
              <li>
                <a
                  href={`mailto:${SITE_META.contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span>{SITE_META.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_META.contact.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.5} />
                  <span className="tabular-nums">{SITE_META.contact.phone}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_META.contact.instagramHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Trees of Peace Africa on Instagram"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/25 bg-[#102B22]/50 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 hover:border-[#C89B3C] hover:bg-[#FAF8F4] hover:text-[#163A2E] transition-colors"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_META.contact.facebookHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Trees of Peace Africa on Facebook"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/25 bg-[#102B22]/50 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 hover:border-[#C89B3C] hover:bg-[#FAF8F4] hover:text-[#163A2E] transition-colors"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
                <span>Facebook</span>
              </a>
              <a
                href={SITE_META.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Trees of Peace Africa on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/25 bg-[#102B22]/50 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 hover:border-[#C89B3C] hover:bg-[#FAF8F4] hover:text-[#163A2E] transition-colors"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Prayer & Newsletter Signup */}
          <div className="md:col-span-3 space-y-3">
            <p className="kicker text-[10px] text-[#C89B3C]">Prayer & Ministry Updates</p>
            <p className="text-xs text-[#FAF8F4]/75 leading-relaxed">
              Receive field stories, Community Centre milestones, and seasonal prayer & thanksgiving notes.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-[#C89B3C]/40 bg-[#102B22] px-4 py-3 text-xs text-[#FAF8F4]">
                <CheckCircle2 className="h-4 w-4 text-[#C89B3C] shrink-0" strokeWidth={1.6} />
                <span>Thank you for joining our prayer & ministry update list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for prayer and ministry updates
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
                    aria-label="Subscribe to updates"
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

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF8F4]/60">
          <p>
            © {new Date().getFullYear()} {SITE_META.name} ({SITE_META.shortName}). All rights reserved.
          </p>
          <p className="font-editorial italic text-sm text-[#FAF8F4]/78">
            “Planting seeds of peace that will bear fruit for generations.”
          </p>
        </div>
      </div>
    </footer>
  );
}
