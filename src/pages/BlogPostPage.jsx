import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';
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

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-forest">
          Article Not Found
        </h1>
        <p className="text-base text-charcoal/75">
          The requested blog article could not be found.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 bg-forest text-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-forest-dark transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageBanner
        title={post.title}
        eyebrow="Bhitarkanika Blog"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
        ]}
      />

      <article className="py-14 lg:py-20 bg-ivory">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-sand text-xs text-charcoal/70">
            <div className="inline-flex items-center gap-2 uppercase tracking-[0.14em] text-bronze font-semibold">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            </div>

            <a
              href={post.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-forest hover:text-bronze transition-colors font-medium"
            >
              <span>Original Post</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mb-10 overflow-hidden border border-sand bg-sand/30">
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[440px] object-cover"
            />
          </div>

          <div
            className="editorial-prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <div className="mt-12 pt-8 border-t border-sand">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-bronze transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Articles</span>
            </Link>
          </div>
        </div>
      </article>

      <BookingSection />
    </>
  );
}
