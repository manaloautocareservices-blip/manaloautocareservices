import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_PERSONS, SHOP_INFO } from '../data/shopData';

export function Footer() {
  return (
    <footer className="bg-[#081024] text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#081024] ring-1 ring-white/20 shrink-0">
              <img
                src={SHOP_INFO.logoPath}
                alt="Manalo Auto Care Services logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.06]"
              />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white">
                {SHOP_INFO.name}
              </p>
              <p className="text-sm text-slate-400">{SHOP_INFO.tagline}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#estimator" className="hover:text-white transition-colors">
              Estimator
            </a>
            <a href="#why-manalo" className="hover:text-white transition-colors">
              Why Manalo
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#booking" className="hover:text-white transition-colors">
              Book Service
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" aria-hidden="true" />
              {SHOP_INFO.addressLine1}, {SHOP_INFO.addressLine2}
            </span>
            <a
              href={`mailto:${SHOP_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
              {SHOP_INFO.email}
            </a>
            <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
              <Phone className="w-3.5 h-3.5 text-red-500 shrink-0" aria-hidden="true" />
              {CONTACT_PERSONS.map((person, index) => (
                <span key={person.name} className="inline-flex items-center gap-1.5">
                  <span>{person.name}:</span>
                  <a
                    href={person.telHref}
                    className="font-mono text-slate-200 hover:text-white transition-colors tabular-nums whitespace-nowrap"
                  >
                    {person.displayPhone}
                  </a>
                  {index < CONTACT_PERSONS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-600 ml-1">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={SHOP_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <span className="text-slate-500">
              © {new Date().getFullYear()} {SHOP_INFO.name}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
