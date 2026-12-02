import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Accessibility,
  Armchair,
  ArrowRight,
  BellRing,
  Binoculars,
  Car,
  Compass,
  ConciergeBell,
  Droplets,
  Flame,
  Flower2,
  PartyPopper,
  ShieldCheck,
  Stethoscope,
  Trees,
  Tv,
  Utensils,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wind,
} from 'lucide-react';
import { FACILITIES_DATA } from '../../data/facilitiesData';

const FACILITY_ICONS = {
  Car,
  ConciergeBell,
  BellRing,
  Trees,
  Waves,
  Flower2,
  Wind,
  Utensils,
  Droplets,
  Armchair,
  Compass,
  Flame,
  PartyPopper,
  ShieldCheck,
  Stethoscope,
  Tv,
  Wifi,
  UtensilsCrossed,
  Accessibility,
  Binoculars,
};

export default function FacilitiesSection({ showPageLink = true }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="py-20 lg:py-28 bg-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze mb-3">
              Comfort &amp; Hospitality
            </p>
            <h2
              id="facilities-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest leading-[1.14]"
            >
              Services &amp; Facilities
            </h2>
          </div>

          {showPageLink && (
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-bronze transition-colors self-start md:self-auto"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Architectural hairline grid presenting all 20 published facilities */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-sand border border-sand"
        >
          {FACILITIES_DATA.map((facility) => {
            const IconComponent = FACILITY_ICONS[facility.icon] || Compass;
            return (
              <div
                key={facility.id}
                className="bg-ivory p-5 sm:p-6 flex items-center gap-4 hover:bg-sand/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 shrink-0 flex items-center justify-center border border-sand bg-sand/30 text-bronze">
                  <IconComponent className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-sm sm:text-[15px] font-medium text-charcoal leading-snug">
                  {facility.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
