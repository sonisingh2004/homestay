import { MapPin } from 'lucide-react';
import { CONTACT_INFO } from '../../data/siteData';

export default function MapSection() {
  return (
    <section
      id="location-map"
      aria-label="Property location map"
      className="pb-20 lg:pb-24 bg-sand/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ivory border border-sand p-2 sm:p-3">
          <div className="px-3 py-2.5 border-b border-sand flex items-center justify-between gap-4 text-xs text-charcoal/75">
            <span className="inline-flex items-center gap-2 font-medium text-forest">
              <MapPin className="w-3.5 h-3.5 text-bronze shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.fullAddress}</span>
            </span>
            <span className="hidden sm:inline uppercase tracking-[0.14em] text-[10px] text-bronze font-semibold">
              Google Maps
            </span>
          </div>

          <div className="w-full aspect-[16/9] sm:aspect-[21/9] min-h-[300px] bg-sand/30 overflow-hidden">
            <iframe
              title="Bhitarkanika Mangroves Home Stay Map"
              src={CONTACT_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
