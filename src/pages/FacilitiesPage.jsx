import PageBanner from '../components/common/PageBanner';
import FacilitiesSection from '../components/home/FacilitiesSection';
import BookingSection from '../components/home/BookingSection';

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="Facilities"
        eyebrow="Amenities & Guest Services"
      />
      <FacilitiesSection showPageLink={false} />
      <BookingSection />
    </>
  );
}
