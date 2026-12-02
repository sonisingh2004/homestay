import { Phone, Clock, RotateCcw, ShieldAlert } from 'lucide-react';
import { CANCELLATION_RULES, CONTACT_INFO } from '../data/siteData';
import PageBanner from '../components/common/PageBanner';

const PENALTY_TIERS = [
  { label: 'Before 48 hours of check-in', penalty: '10% Penalty' },
  { label: 'Before 24 hours of check-in', penalty: '90% Penalty' },
  { label: 'Beyond 24 hours of check-in', penalty: '100% Penalty' },
];

export default function CancellationPage() {
  return (
    <>
      <PageBanner
        title={CANCELLATION_RULES.title}
        eyebrow="Booking Policy"
        subtitle={CANCELLATION_RULES.intro}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Cancellation Rules */}
          <div className="bg-sand/35 border border-sand p-7 sm:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-ivory text-bronze shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {CANCELLATION_RULES.rulesHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PENALTY_TIERS.map((tier) => (
                <div
                  key={tier.label}
                  className="bg-ivory border border-sand p-5 space-y-2"
                >
                  <Clock className="w-4 h-4 text-bronze" aria-hidden="true" />
                  <p className="font-serif text-2xl font-semibold text-forest">
                    {tier.penalty}
                  </p>
                  <p className="text-xs text-charcoal/75 leading-relaxed">
                    {tier.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="space-y-3 pt-2 text-sm sm:text-base text-charcoal/85 list-disc pl-5">
              {CANCELLATION_RULES.rules.map((rule) => (
                <li key={rule} className="leading-relaxed">
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          {/* Refund Rules */}
          <div className="bg-ivory border border-sand p-7 sm:p-10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center border border-sand bg-sand/35 text-bronze shrink-0">
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-3xl font-semibold text-forest">
                {CANCELLATION_RULES.refundHeading}
              </h2>
            </div>

            <p className="text-base text-charcoal/85 leading-relaxed">
              {CANCELLATION_RULES.refundText}
            </p>
          </div>

          {/* Query Box */}
          <div className="bg-forest text-ivory p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze mb-1">
                Support Desk
              </p>
              <p className="font-serif text-2xl font-medium">
                {CANCELLATION_RULES.queryText}
              </p>
            </div>

            <a
              href={CONTACT_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2.5 bg-bronze text-forest-dark px-6 py-3.5 text-sm font-semibold tracking-wide hover:bg-sand transition-colors self-start sm:self-auto"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{CANCELLATION_RULES.queryPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
