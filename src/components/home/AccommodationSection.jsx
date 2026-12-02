import { ACCOMMODATION_OVERVIEW, ROOMS_DATA } from '../../data/roomsData';
import RoomCard from './RoomCard';

export default function AccommodationSection() {
  return (
    <section
      id="accommodation"
      aria-labelledby="accommodation-heading"
      className="py-20 lg:py-28 bg-sand/40 border-y border-sand"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze mb-3">
            {ACCOMMODATION_OVERVIEW.roomTypesHeading}
          </p>
          <h2
            id="accommodation-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-forest leading-[1.14] mb-4"
          >
            {ACCOMMODATION_OVERVIEW.heading}
          </h2>
          <p className="text-base text-charcoal/85 leading-relaxed">
            {ACCOMMODATION_OVERVIEW.intro}
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {ROOMS_DATA.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>

        {/* Original Closing Note */}
        <div className="mt-12 pt-8 border-t border-sand grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-charcoal/80 leading-relaxed">
          {ACCOMMODATION_OVERVIEW.closingParagraphs.map((text) => (
            <p key={text.slice(0, 32)}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
