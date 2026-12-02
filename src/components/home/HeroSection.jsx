import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  HERO_SLIDES,
  SITE_INFO,
  CONTACT_INFO,
  BOOKING_SECTION_CONTENT,
} from '../../data/siteData';

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Hero showcase"
      className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-end bg-forest-dark overflow-hidden"
    >
      {/* Background landscape slider using original property photos */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.alt}
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.9, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Subtle editorial dark gradient overlay for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/45 to-forest-dark/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest-dark/70 via-forest-dark/25 to-transparent"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 sm:pb-16 lg:pb-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-sand/90 mb-4">
            <MapPin className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
            <span>Bankual, Dangamal, Rajnagar · Kendrapara, Odisha</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-ivory leading-[1.08] tracking-tight mb-5">
            {SITE_INFO.name}
          </h1>

          <p className="text-base sm:text-lg text-sand/90 leading-relaxed max-w-2xl mb-8">
            Nestled forest-side amidst lush greenery close to Bhitarkanika
            Wildlife Sanctuary and Bhitarkanika National Park — experience a
            serene escape where dense mangroves, tranquil rivers, and warm
            Indian-style hospitality come together.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={SITE_INFO.bookingPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-bronze text-forest-dark px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-sand transition-colors duration-200"
            >
              <span>{BOOKING_SECTION_CONTENT.bookNowLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 border border-ivory/45 bg-forest-dark/40 text-ivory px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:border-bronze hover:text-bronze transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-bronze" aria-hidden="true" />
              <span>Call {CONTACT_INFO.primaryPhone}</span>
            </a>

            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-sand hover:text-bronze px-3 py-3 transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>

        {/* Slide Controls */}
        <div className="mt-10 pt-6 border-t border-ivory/15 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slide selector">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`View slide ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-8 bg-bronze'
                    : 'w-3 bg-ivory/35 hover:bg-ivory/65'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero photo"
              className="w-9 h-9 inline-flex items-center justify-center border border-ivory/25 text-ivory hover:border-bronze hover:text-bronze transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero photo"
              className="w-9 h-9 inline-flex items-center justify-center border border-ivory/25 text-ivory hover:border-bronze hover:text-bronze transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
