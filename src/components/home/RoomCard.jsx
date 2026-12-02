import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../../data/siteData';

export default function RoomCard({ room, index = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      className="group flex flex-col bg-ivory border border-sand hover:border-bronze/60 transition-colors duration-300"
    >
      {/* Room Photo */}
      <div className="relative overflow-hidden bg-sand/40">
        <img
          src={room.image}
          alt={room.caption}
          loading="lazy"
          className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 bg-forest-dark/90 text-ivory px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]">
          {room.inventoryLabel}
        </span>
      </div>

      {/* Room Details */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-baseline justify-between gap-3 mb-3">
            <h3 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-forest">
              {room.name}
            </h3>
            {room.priceDisplay ? (
              <div className="text-right shrink-0">
                <span className="font-serif text-2xl font-semibold text-charcoal">
                  {room.priceDisplay}
                </span>
                <span className="block text-[11px] uppercase tracking-[0.1em] text-charcoal/65">
                  {room.priceUnit}
                </span>
              </div>
            ) : (
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-bronze shrink-0">
                Suite Category
              </span>
            )}
          </div>

          <p className="text-sm text-charcoal/80 leading-relaxed mb-5">
            {room.description}
          </p>
        </div>

        <div className="pt-5 border-t border-sand flex flex-wrap items-center justify-between gap-3">
          {!room.priceDisplay && (
            <p className="w-full text-xs text-charcoal/65 mb-1">
              {room.priceNote}
            </p>
          )}

          <a
            href={room.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-forest text-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-forest-dark transition-colors"
          >
            <span>Book Now!</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={CONTACT_INFO.primaryPhoneHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:text-bronze transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Inquire</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
