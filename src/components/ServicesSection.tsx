import { useState } from 'react';
import { ArrowUpRight, Check, Clock } from 'lucide-react';
import {
  CORE_SERVICES_HIGHLIGHT,
  SERVICES,
  type ServiceItem,
} from '../data/shopData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type CategoryFilter = 'all' | 'body' | 'engine' | 'aircon' | 'brakes';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'body', label: 'Body, Paint & Detailing' },
  { id: 'engine', label: 'Engine & PMS' },
  { id: 'aircon', label: 'Aircon' },
  { id: 'brakes', label: 'Brakes & Chassis' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  const photoServices = visibleServices.filter((s) => Boolean(s.image));
  const specialtyServices = visibleServices.filter((s) => !s.image);

  const handleBookService = (service: ServiceItem) => {
    onSelectService(service.title);
  };

  return (
    <section id="services" className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-800 mb-2">
              Our Services · Manalo Auto Care Services (MACS)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Routine Maintenance, Repainting, Body Repairs &amp; Mechanical Work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter workshop services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-slate-200/70 rounded-xl self-start lg:self-auto"
          >
            {FILTERS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                    isSelected
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Core MACS Services Quick Checklist Bar */}
        <div className="mb-10 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {CORE_SERVICES_HIGHLIGHT.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveFilter(item.filter)}
                className="flex items-center gap-2.5 text-left px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
              >
                <Check
                  className="w-4 h-4 text-red-600 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-900 transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Photographed Flagship Services (Asymmetric Bento Grid) */}
        {photoServices.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
            {photoServices.map((service) => {
              const colSpan =
                activeFilter === 'all' && service.featuredSpan === 'wide'
                  ? 'lg:col-span-7'
                  : activeFilter === 'all'
                    ? 'lg:col-span-5'
                    : photoServices.length === 1
                      ? 'lg:col-span-12'
                      : 'lg:col-span-6';

              return (
                <article
                  key={service.id}
                  className={`${colSpan} bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col`}
                >
                  <div className="aspect-[16/10] sm:aspect-[4/3] lg:h-68 w-full overflow-hidden bg-slate-900">
                    <ResilientImage
                      src={service.image!}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover object-[center_22%]"
                    />
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                        <span className="font-mono text-red-600 font-semibold tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-blue-900 font-semibold">
                          {service.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          {service.turnaround}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-[26px] font-bold text-slate-900 leading-tight">
                        {service.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {service.checklist.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <Check
                              className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => handleBookService(service)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-900 hover:bg-red-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                      >
                        <span>Request Estimate</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Specialty Mechanical & Body Cards (Clean Typographic Cards) */}
        {specialtyServices.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialtyServices.map((service) => (
              <article
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                    <span className="font-mono text-red-600 font-semibold tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-blue-900 font-semibold">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check
                          className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {service.turnaround}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleBookService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded"
                  >
                    <span>Book Checkup</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
