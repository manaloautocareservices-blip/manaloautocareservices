import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { HERO_CAPABILITIES, SHOP_INFO } from '../data/shopData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#081024] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 6 columns: Proposition & Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-sm font-medium text-blue-300 mb-4">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
              <span>24 Bagong Calzada St.</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>Ususan, Taguig City</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.03] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4rem)' }}
            >
              Your Trusted One-Stop Auto Repair Shop in Taguig City
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {SHOP_INFO.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#081024] focus-visible:ring-red-500"
              >
                <span>Schedule Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={SHOP_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:text-white border border-blue-700/70 hover:border-blue-500 bg-blue-950/50 hover:bg-blue-900/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>Facebook Page</span>
                <ExternalLink className="w-4 h-4 text-blue-300" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-slate-400">
              Inquiries:{' '}
              <a
                href="tel:+639399545474"
                className="font-mono text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                0939 954 5474
              </a>{' '}
              (Juvy) ·{' '}
              <a
                href="tel:+639480515438"
                className="font-mono text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                0948 051 5438
              </a>{' '}
              (Jane) ·{' '}
              <a
                href="tel:+639930074362"
                className="font-mono text-slate-200 hover:text-white transition-colors tabular-nums"
              >
                0993 007 4362
              </a>{' '}
              (Carlos)
            </p>
          </div>

          {/* Right 6 columns: Realistic Workshop Image + Official Shop Logo Lockup */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-white/15 bg-slate-900">
              <ResilientImage
                src={SHOP_INFO.heroImage}
                alt="Manalo Auto Care Services Filipino mechanic inspecting a red sedan on a blue lift"
                fallbackTitle={SHOP_INFO.name}
                className="w-full h-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060B19]/95 via-[#060B19]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#081024] shrink-0 shadow-lg ring-2 ring-red-600/80">
                  <img
                    src={SHOP_INFO.logoPath}
                    alt="Manalo Auto Care Services official circular logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.06]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight truncate">
                    {SHOP_INFO.name}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {SHOP_INFO.motto} · Mon–Sat 08:00 AM – 05:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column capability strip directly below the hero split */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_CAPABILITIES.map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-red-400 tabular-nums">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-lg font-semibold text-white tracking-wide">
                  {item.title}
                </h2>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
