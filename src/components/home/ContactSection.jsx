import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO, SITE_INFO } from '../../data/siteData';

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-20 lg:pt-24 pb-12 bg-sand/40 border-t border-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze mb-3">
            Reach Us
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest leading-[1.14]"
          >
            Contact Us
          </h2>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {/* Address Card */}
          <div className="bg-ivory border border-sand p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-sand/35 text-bronze mb-5">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-forest mb-3">
                Address
              </h3>
              <address className="not-italic text-sm text-charcoal/85 leading-relaxed space-y-1">
                <p className="font-semibold text-charcoal">
                  {CONTACT_INFO.propertyName}
                </p>
                <p>{CONTACT_INFO.addressLines[0]}</p>
                <p>{CONTACT_INFO.addressLines[1]}</p>
              </address>
            </div>
          </div>

          {/* Telephone & Booking Helpline */}
          <div className="bg-ivory border border-sand p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-sand/35 text-bronze mb-5">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-forest mb-3">
                Phone &amp; Helpline
              </h3>
              <div className="space-y-3 text-sm text-charcoal/85">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 mb-1">
                    Mobile
                  </p>
                  <div className="flex flex-col gap-1">
                    <a
                      href={CONTACT_INFO.primaryPhoneHref}
                      className="font-medium text-forest hover:text-bronze transition-colors"
                    >
                      {CONTACT_INFO.phones[0]}
                    </a>
                    <a
                      href={CONTACT_INFO.secondaryPhoneHref}
                      className="font-medium text-forest hover:text-bronze transition-colors"
                    >
                      {CONTACT_INFO.phones[1]}
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-sand">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 mb-1">
                    Booking Help Line
                  </p>
                  <a
                    href={CONTACT_INFO.primaryPhoneHref}
                    className="font-medium text-forest hover:text-bronze transition-colors"
                  >
                    {CONTACT_INFO.bookingHelpline}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp, Email & Online Portal */}
          <div className="bg-ivory border border-sand p-7 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-sand/35 text-bronze mb-5">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-forest mb-3">
                Direct &amp; Online
              </h3>
              <div className="space-y-3 text-sm text-charcoal/85">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 mb-1">
                    WhatsApp
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-forest hover:text-bronze transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-bronze" aria-hidden="true" />
                    <span>{CONTACT_INFO.whatsappNumber}</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-sand">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 mb-1">
                    Email
                  </p>
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-medium text-forest hover:text-bronze transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-sand">
              <a
                href={SITE_INFO.bookingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full bg-forest text-ivory px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-forest-dark transition-colors"
              >
                <span>Book Now!</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
