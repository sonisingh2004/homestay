import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ExternalLink } from 'lucide-react';
import { SITE_INFO, CONTACT_INFO, NAVIGATION_ITEMS } from '../../data/siteData';
import { DesktopNavigation, MobileNavigation } from './Navigation';

const UTILITY_LINKS = NAVIGATION_ITEMS.filter((item) =>
  ['Search Availability', 'Cancellation & refund rules', 'My account'].includes(
    item.label
  )
);

export default function Header() {
  const { pathname } = useLocation();
  const [openForPath, setOpenForPath] = useState(null);
  const mobileMenuOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-ivory/95 backdrop-blur-sm border-b border-sand">
      {/* Top utility strip preserving original tagline, phone, and portal links */}
      <div className="bg-forest-dark text-ivory/90 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-medium tracking-wide text-sand truncate">
              {SITE_INFO.tagline}
            </span>
            <span className="hidden sm:inline text-ivory/35" aria-hidden="true">
              |
            </span>
            <a
              href={CONTACT_INFO.primaryPhoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-bronze transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-bronze" aria-hidden="true" />
              <span>Booking Inquiry: {CONTACT_INFO.primaryPhone}</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-5 shrink-0">
            {UTILITY_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ivory/85 hover:text-bronze transition-colors whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `transition-colors whitespace-nowrap ${
                      isActive ? 'text-bronze' : 'text-ivory/85 hover:text-bronze'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </div>
        </div>
      </div>

      {/* Main header bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setOpenForPath(null)}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src={SITE_INFO.logoUrl}
            alt={SITE_INFO.name}
            className="h-11 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <span className="block font-serif text-base xl:text-lg font-semibold tracking-tight text-forest leading-tight whitespace-nowrap">
              Bhitarkanika Mangroves
            </span>
            <span className="block text-[10px] font-medium tracking-[0.18em] uppercase text-bronze whitespace-nowrap">
              Home Stay · Odisha
            </span>
          </div>
        </Link>

        <DesktopNavigation />

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SITE_INFO.bookingPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 bg-forest text-ivory px-4 xl:px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase hover:bg-forest-dark transition-colors whitespace-nowrap"
          >
            <span>Book Now!</span>
          </a>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 text-forest hover:bg-sand/50 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setOpenForPath(null)}
      />
    </header>
  );
}
