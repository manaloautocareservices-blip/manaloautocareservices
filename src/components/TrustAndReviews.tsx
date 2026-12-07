import { ExternalLink, ShieldCheck } from 'lucide-react';
import {
  REVIEWS,
  SHOP_INFO,
  SHOP_STANDARDS,
  SUPPORTED_BRANDS,
} from '../data/shopData';
import { ResilientImage } from './ResilientImage';

export function TrustAndReviews() {
  return (
    <>
      {/* Standards & Official Facebook Showcase */}
      <section id="why-manalo" className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Official Facebook Featured Graphic & Brand Coverage */}
            <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[5/4] w-full bg-[#060B19] overflow-hidden">
                <ResilientImage
                  src={SHOP_INFO.facebookFeaturedImage}
                  alt="Manalo Auto Care Services official Facebook featured graphic"
                  fallbackTitle={SHOP_INFO.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col items-center text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {SHOP_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-blue-900">
                  {SHOP_INFO.facebookStats}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-red-600">
                  “{SHOP_INFO.tagline}” · {SHOP_INFO.motto}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-sm">
                  {SHOP_INFO.commitment}
                </p>

                <a
                  href={SHOP_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-red-600 transition-colors"
                >
                  <span>View Official Facebook Page</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="mt-5 pt-5 border-t border-slate-200 w-full">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Makes We Routinely Service
                  </p>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {SUPPORTED_BRANDS.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 3 Core Standards */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-blue-800 mb-2">
                Workshop Guarantee
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
                Honest Mechanical Work Without Dealership Markups
              </h2>

              <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {SHOP_STANDARDS.map((item) => (
                  <div key={item.number} className="py-6 flex items-start gap-5">
                    <span className="font-mono text-sm font-semibold text-red-600 tabular-nums pt-1 shrink-0">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Driver Reviews (Adjacent to Standards) */}
      <section id="reviews" className="bg-slate-50 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-red-600 mb-2">
                Verified Facebook Recommendations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                What Clients Say on Facebook
              </h2>
            </div>

            <a
              href={`${SHOP_INFO.facebookUrl}&sk=reviews`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-900 hover:text-red-600 transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Read Reviews on Facebook</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <p className="text-xs font-medium text-blue-800 mb-3">
                    {review.source}
                  </p>
                  <blockquote className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="font-semibold text-sm text-slate-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Recommends Manalo Auto Care Services · {review.date}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
