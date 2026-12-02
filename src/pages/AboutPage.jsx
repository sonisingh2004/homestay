import { ABOUT_PAGE_CONTENT } from '../data/siteData';
import PageBanner from '../components/common/PageBanner';
import AccommodationSection from '../components/home/AccommodationSection';
import BookingSection from '../components/home/BookingSection';

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title={ABOUT_PAGE_CONTENT.title}
        eyebrow="Our Story & Hospitality"
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="overflow-hidden border border-sand bg-sand/30">
            <img
              src={ABOUT_PAGE_CONTENT.bannerImage}
              alt={ABOUT_PAGE_CONTENT.heading}
              className="w-full aspect-[1100/458] object-cover"
            />
          </div>

          <div className="space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              {ABOUT_PAGE_CONTENT.heading}
            </h2>
            <div className="w-16 h-[1.5px] bg-bronze" aria-hidden="true" />
            <div className="space-y-4 text-base text-charcoal/85 leading-relaxed">
              {ABOUT_PAGE_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AccommodationSection />
      <BookingSection />
    </>
  );
}
