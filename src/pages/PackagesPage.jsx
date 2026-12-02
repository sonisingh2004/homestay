import { Phone, MessageCircle, ArrowRight, Compass } from 'lucide-react';
import {
  PACKAGES_CONTENT,
  CONTACT_INFO,
  SITE_INFO,
} from '../data/siteData';
import PageBanner from '../components/common/PageBanner';

export default function PackagesPage() {
  return (
    <>
      <PageBanner
        title={PACKAGES_CONTENT.title}
        eyebrow="Curated Stays"
      />

      <section className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sand/40 border border-sand p-8 sm:p-12 text-center space-y-5">
            <div className="w-12 h-12 mx-auto flex items-center justify-center border border-sand bg-ivory text-bronze">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              {PACKAGES_CONTENT.statusHeading}
            </h2>

            <p className="text-sm sm:text-base text-charcoal/80 max-w-lg mx-auto leading-relaxed">
              Package details are being prepared. In the meantime, you can book
              rooms online or contact our desk directly by telephone or WhatsApp
              for availability and stay inquiries.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={SITE_INFO.bookingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-forest-dark transition-colors"
              >
                <span>Book Now!</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 border border-forest/35 text-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-ivory transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
                <span>{CONTACT_INFO.primaryPhone}</span>
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-forest/35 text-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] hover:bg-ivory transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
