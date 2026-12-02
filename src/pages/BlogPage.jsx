import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import PageBanner from '../components/common/PageBanner';
import BookingSection from '../components/home/BookingSection';

function formatBlogDate(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function BlogPage() {
  return (
    <>
      <PageBanner
        title="Blog"
        eyebrow="Bhitarkanika Travel Journal"
        subtitle="Guides, itineraries, wildlife insights, and travel tips for visiting Bhitarkanika National Park and Wildlife Sanctuary."
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col bg-ivory border border-sand hover:border-bronze/60 transition-colors"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="block overflow-hidden bg-sand/30 aspect-[3/2]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-bronze font-semibold mb-2.5">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-forest leading-snug mb-3">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="hover:text-bronze transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-charcoal/75 leading-relaxed line-clamp-3 mb-5">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-sand">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest hover:text-bronze transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingSection />
    </>
  );
}
