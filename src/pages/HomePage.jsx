import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import AccommodationSection from '../components/home/AccommodationSection';
import BookingSection from '../components/home/BookingSection';
import FacilitiesSection from '../components/home/FacilitiesSection';
import ContactSection from '../components/home/ContactSection';
import MapSection from '../components/home/MapSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <AccommodationSection />
      <BookingSection />
      <FacilitiesSection />
      <ContactSection />
      <MapSection />
    </>
  );
}
