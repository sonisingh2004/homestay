import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import {
  SITE_INFO,
  CONTACT_INFO,
  NAVIGATION_ITEMS,
} from '../../data/siteData';

export default function Footer() {
  const internalNav = NAVIGATION_ITEMS.filter((item) => !item.external);
  const externalNav = NAVIGATION_ITEMS.filter((item) => item.external);

  return (
    <footer className="bg-forest-dark text-ivory border-t border-bronze/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={SITE_INFO.logoUrl}
                alt={SITE_INFO.name}
                className="h-14 w-auto object-contain bg-ivory/95 p-1.5"
              />
              <div>
                <p className="font-serif text-xl font-semibold text-ivory leading-tight">
                  {SITE_INFO.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-bronze mt-0.5">
                  {SITE_INFO.tagline}
                </p>
              </div>
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed max-w-sm">
              Nestled forest-side amidst lush greenery close to Bhitarkanika
              Wildlife Sanctuary and Bhitarkanika National Park — blending
              Indian-style hospitality with modern comfort.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE_INFO.bookingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-bronze text-forest-dark px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-sand transition-colors"
              >
                <span>Book Now!</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-ivory/30 text-ivory px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] hover:border-bronze hover:text-bronze transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-sand tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {internalNav.slice(0, 6).map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/75 hover:text-bronze transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guest Information */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-sand tracking-wide mb-4">
              Guest Info
            </h3>
            <ul className="space-y-2.5 text-sm">
              {internalNav.slice(6).map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-ivory/75 hover:text-bronze transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {externalNav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ivory/75 hover:text-bronze transition-colors"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-sand tracking-wide mb-4">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {CONTACT_INFO.propertyName}
                  <br />
                  {CONTACT_INFO.addressLines[0]}
                  <br />
                  {CONTACT_INFO.addressLines[1]}
                </address>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-bronze shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <div>
                    <a
                      href={CONTACT_INFO.primaryPhoneHref}
                      className="hover:text-bronze transition-colors"
                    >
                      {CONTACT_INFO.phones[0]}
                    </a>
                    {', '}
                    <a
                      href={CONTACT_INFO.secondaryPhoneHref}
                      className="hover:text-bronze transition-colors"
                    >
                      {CONTACT_INFO.phones[1]}
                    </a>
                  </div>
                  <p className="text-xs text-ivory/60">
                    Booking Helpline &amp; WhatsApp: {CONTACT_INFO.bookingHelpline}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-bronze shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:text-bronze transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Credit Bar */}
        <div className="mt-12 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>
            Copyright {SITE_INFO.copyrightYear} — {SITE_INFO.name}.
          </p>
          <p>
            Developed by{' '}
            <a
              href={SITE_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sand hover:text-bronze transition-colors"
            >
              {SITE_INFO.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
