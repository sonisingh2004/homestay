import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export default function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-6">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
        404
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
        Page Not Found
      </h1>
      <p className="text-base text-charcoal/75 max-w-md mx-auto">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-forest/35 text-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-sand/50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <a
          href={SITE_INFO.bookingPortalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-forest-dark transition-colors"
        >
          <span>Book Now!</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
