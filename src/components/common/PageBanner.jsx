import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({
  title,
  eyebrow,
  subtitle,
  breadcrumbs = [{ label: 'Home', to: '/' }],
}) {
  return (
    <section className="bg-forest-dark text-ivory border-b border-bronze/25 py-14 sm:py-18 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ivory/70">
            {breadcrumbs.map((crumb) => (
              <li key={crumb.to} className="inline-flex items-center gap-1.5">
                <Link
                  to={crumb.to}
                  className="hover:text-bronze transition-colors"
                >
                  {crumb.label}
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-ivory/40" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="text-sand font-medium truncate max-w-xs sm:max-w-md">
              {title}
            </li>
          </ol>
        </nav>

        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze mb-2.5">
            {eyebrow}
          </p>
        )}

        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory leading-[1.12] max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-sm sm:text-base text-ivory/80 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
