import { useState } from 'react';
import { Calendar, ExternalLink, Compass, Expand } from 'lucide-react';
import { EXPLORE_BHITARKANIKA } from '../data/galleryData';
import { SITE_INFO } from '../data/siteData';
import PageBanner from '../components/common/PageBanner';
import Lightbox from '../components/common/Lightbox';
import BookingSection from '../components/home/BookingSection';

export default function ExplorePage() {
  const [activeIndex, setActiveIndex] = useState(null);
  const { images } = EXPLORE_BHITARKANIKA;

  return (
    <>
      <PageBanner
        title={EXPLORE_BHITARKANIKA.title}
        eyebrow="Sanctuary & National Park"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Editorial Sanctuary Overview + Seasonal Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Ecosystem &amp; Wildlife</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
                {EXPLORE_BHITARKANIKA.aboutHeading}
              </h2>
              <div className="w-16 h-[1.5px] bg-bronze" aria-hidden="true" />
              <div className="space-y-4 text-base text-charcoal/85 leading-relaxed">
                {EXPLORE_BHITARKANIKA.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href={SITE_INFO.officialParkLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-bronze transition-colors"
                >
                  <span>Visit Bhitarkanika Resource</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-sand/45 border border-sand p-7 sm:p-9 space-y-4">
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-ivory text-bronze">
                <Calendar className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {EXPLORE_BHITARKANIKA.whenToVisitHeading}
              </h2>
              <h3 className="font-serif text-xl font-medium text-charcoal">
                {EXPLORE_BHITARKANIKA.whenToVisitSubheading}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-charcoal/85 leading-relaxed">
                {EXPLORE_BHITARKANIKA.whenToVisitParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </aside>
          </div>

          {/* Sanctuary Photo Grid */}
          <div className="pt-8 border-t border-sand">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze mb-2">
                Visual Archive
              </p>
              <h2 className="font-serif text-3xl font-semibold text-forest">
                Flora, Fauna &amp; Waterways of Bhitarkanika
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative aspect-[4/3] overflow-hidden border border-sand bg-sand/30 text-left focus-visible:outline-2"
                >
                  <img
                    src={src}
                    alt={`Bhitarkanika wildlife and mangroves ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-forest-dark/80 text-ivory opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingSection />

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        altPrefix="Bhitarkanika sanctuary photo"
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
        }
        onNext={() => setActiveIndex((prev) => (prev + 1) % images.length)}
      />
    </>
  );
}
