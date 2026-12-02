import PageBanner from '../components/common/PageBanner';
import ContactSection from '../components/home/ContactSection';
import MapSection from '../components/home/MapSection';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact us"
        eyebrow="Direct Desk & Location"
      />
      <ContactSection />
      <MapSection />
    </>
  );
}
