import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WELCOME_CONTENT } from '../../data/siteData';
import { GALLERY_IMAGES } from '../../data/galleryData';

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const featureImage = GALLERY_IMAGES[0];

  return (
    <section
      id="about"
      aria-labelledby="welcome-heading"
      className="py-20 lg:py-28 bg-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Narrative */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
              Forest-Side Eco-Retreat
            </p>

            <h2
              id="welcome-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest leading-[1.14]"
            >
              {WELCOME_CONTENT.heading}
            </h2>

            <div className="w-16 h-[1.5px] bg-bronze" aria-hidden="true" />

            <div className="space-y-4 text-base text-charcoal/85 leading-relaxed">
              {WELCOME_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            {/* Key Room Mix Summary (Verified Inventory) */}
            <div className="pt-4 border-t border-sand grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                  1
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal/70 mt-0.5">
                  VIP Suite
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                  3
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal/70 mt-0.5">
                  AC Rooms
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                  5
                </p>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal/70 mt-0.5">
                  Non-AC Rooms
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                to="/about-us"
                className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-forest-dark transition-colors"
              >
                <span>About Our Stay</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/explore-bhitarkanika"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-bronze transition-colors"
              >
                <span>Explore Bhitarkanika</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Property Photography Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="overflow-hidden border border-sand bg-sand/30">
                <img
                  src={featureImage}
                  alt="Bhitarkanika Mangroves Home Stay amidst lush greenery"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover hover:scale-[1.02] transition-transform duration-700"
                />
              </div>

              {WELCOME_CONTENT.monsoonImage && (
                <div className="mt-6 flex items-center gap-4 p-4 bg-sand/45 border border-sand">
                  <img
                    src={WELCOME_CONTENT.monsoonImage}
                    alt="Seasonal highlight at Bhitarkanika Mangroves Home Stay"
                    loading="lazy"
                    className="w-20 h-20 object-contain shrink-0 bg-ivory p-1.5 border border-sand"
                  />
                  <div className="text-sm text-charcoal/80 leading-snug">
                    <p className="font-serif text-lg font-semibold text-forest">
                      Year-Round Mangrove Escape
                    </p>
                    <p className="mt-0.5 text-xs text-charcoal/70">
                      Close to Bhitarkanika Wildlife Sanctuary &amp; Bhitarkanika
                      National Park.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
