import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BOOKING_SECTION_CONTENT,
  CONTACT_INFO,
  SITE_INFO,
} from '../../data/siteData';

export default function BookingSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="py-20 lg:py-24 bg-forest text-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
              Reservations &amp; Direct Assistance
            </p>
            <h2
              id="booking-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-ivory leading-[1.15]"
            >
              {BOOKING_SECTION_CONTENT.heading}
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-2xl">
              Reserve online via our booking portal or reach our desk directly
              by telephone or WhatsApp for immediate room availability and
              booking assistance.
            </p>
            <div className="pt-2">
              <Link
                to="/cancellation-refund-rules"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-sand hover:text-bronze transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-bronze" aria-hidden="true" />
                <span>View Cancellation &amp; Refund Rules</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <a
              href={SITE_INFO.bookingPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-3 bg-bronze text-forest-dark px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-sand transition-colors"
            >
              <span>{BOOKING_SECTION_CONTENT.bookNowLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-between gap-3 border border-ivory/30 bg-forest-dark/40 text-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] hover:border-bronze hover:text-bronze transition-colors"
            >
              <span>{BOOKING_SECTION_CONTENT.callLabel}</span>
              <Phone className="w-4 h-4 text-bronze shrink-0" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-3 border border-ivory/30 bg-forest-dark/40 text-ivory px-6 py-4 text-xs font-semibold uppercase tracking-[0.1em] hover:border-bronze hover:text-bronze transition-colors"
            >
              <span>{BOOKING_SECTION_CONTENT.whatsappLabel}</span>
              <MessageCircle
                className="w-4 h-4 text-bronze shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
