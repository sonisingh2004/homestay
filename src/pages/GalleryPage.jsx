import { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/galleryData';
import PageBanner from '../components/common/PageBanner';
import Lightbox from '../components/common/Lightbox';
import BookingSection from '../components/home/BookingSection';

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <PageBanner
        title="Gallery"
        eyebrow="Property & Grounds"
        subtitle="Explore photographs of Bhitarkanika Mangroves Home Stay, our rooms, gardens, and natural surroundings."
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_IMAGES.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative aspect-[3/2] overflow-hidden border border-sand bg-sand/30 text-left focus-visible:outline-2"
              >
                <img
                  src={src}
                  alt={`Bhitarkanika Mangroves Home Stay photo ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 flex items-center justify-center bg-forest-dark/80 text-ivory opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <BookingSection />

      <Lightbox
        images={GALLERY_IMAGES}
        activeIndex={activeIndex}
        altPrefix="Bhitarkanika Mangroves Home Stay gallery photo"
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex(
            (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
          )
        }
        onNext={() =>
          setActiveIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)
        }
      />
    </>
  );
}
