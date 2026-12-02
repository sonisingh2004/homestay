import { NavLink } from 'react-router-dom';
import { ExternalLink, Phone, MessageCircle } from 'lucide-react';
import {
  NAVIGATION_ITEMS,
  CONTACT_INFO,
  SITE_INFO,
} from '../../data/siteData';

const PRIMARY_LABELS = new Set([
  'Home',
  'About us',
  'Explore Bhitarkanika',
  'Facilities',
  'Packages',
  'Gallery',
  'Blog',
  'Contact us',
]);

export function DesktopNavigation() {
  const primaryItems = NAVIGATION_ITEMS.filter((item) =>
    PRIMARY_LABELS.has(item.label)
  );

  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center gap-4 xl:gap-6 min-w-0"
    >
      {primaryItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `relative py-1.5 text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
              isActive
                ? 'text-forest after:scale-x-100'
                : 'text-charcoal/80 hover:text-forest after:scale-x-0 hover:after:scale-x-100'
            } after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-bronze after:origin-left after:transition-transform after:duration-200`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export function MobileNavigation({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation"
      className="lg:hidden border-t border-sand bg-ivory px-5 py-6 shadow-sm"
    >
      <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
        {NAVIGATION_ITEMS.map((item) =>
          item.external ? (
            <a
              key={item.label}
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center justify-between py-2.5 px-3 text-sm font-medium text-charcoal/90 hover:text-forest hover:bg-sand/40 transition-colors"
            >
              <span>{item.label}</span>
              <ExternalLink className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
            </a>
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `py-2.5 px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-forest text-ivory'
                    : 'text-charcoal/90 hover:text-forest hover:bg-sand/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          )
        )}
      </nav>

      <div className="mt-5 pt-5 border-t border-sand flex flex-col gap-2.5">
        <a
          href={SITE_INFO.bookingPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-forest text-ivory px-4 py-3 text-xs font-semibold tracking-[0.1em] uppercase hover:bg-forest-dark transition-colors"
        >
          Book Now!
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT_INFO.primaryPhoneHref}
            className="inline-flex items-center justify-center gap-1.5 border border-forest/30 text-forest px-3 py-2.5 text-xs font-medium hover:bg-sand/50 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 border border-forest/30 text-forest px-3 py-2.5 text-xs font-medium hover:bg-sand/50 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
