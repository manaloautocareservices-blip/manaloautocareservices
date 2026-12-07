import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CONTACT_PERSONS, SERVICES, SHOP_HOURS, SHOP_INFO } from '../data/shopData';

interface BookingAndLocationProps {
  preselectedService: string;
  preselectedVehicleNote: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  vehicle: string;
  service: string;
  preferredDate: string;
  notes: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Checkup / Not Sure Yet',
];

export function BookingAndLocation({
  preselectedService,
  preselectedVehicleNote,
}: BookingAndLocationProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    vehicle: '',
    service: SERVICE_OPTIONS[0],
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService,
        vehicle:
          !prev.vehicle && preselectedVehicleNote
            ? `${preselectedVehicleNote} — `
            : prev.vehicle,
      }));
    }
  }, [preselectedService, preselectedVehicleNote]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid mobile or landline number.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.vehicle.trim()) {
      nextErrors.vehicle = 'Please enter your vehicle make and model (e.g. 2019 Toyota Vios).';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred shop date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`MAC-${randomCode}`);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Service Booking Request (${submittedRef || 'New'}): ${form.vehicle}`
    );
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nPhone: ${form.phone}\nVehicle: ${form.vehicle}\nService: ${form.service}\nPreferred Date: ${form.preferredDate}\nNotes: ${form.notes || 'None'}`
    );
    return `mailto:${SHOP_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="booking" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Service Booking Form */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-red-600 mb-2">
              Schedule a Bay or Request an Estimate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance">
              Book Your Auto Service in Taguig
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
              Reserve your service slot ahead of time or describe what your vehicle is experiencing.
              Our team confirms availability promptly via phone, email, or Facebook.
            </p>

            {submittedRef ? (
              <div
                role="status"
                className="mt-8 rounded-2xl border border-blue-200 bg-blue-50/60 p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="w-7 h-7 text-blue-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-3">
                    <div>
                      <p className="font-mono text-xs font-semibold text-blue-800 tabular-nums">
                        Reference {submittedRef}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                        Appointment Request Ready
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      Thank you, <span className="font-semibold">{form.fullName}</span>. Your
                      request for <span className="font-semibold">{form.service}</span> on{' '}
                      <span className="font-semibold tabular-nums">{form.preferredDate}</span> for
                      your <span className="font-semibold">{form.vehicle}</span> has been recorded.
                    </p>
                    <p className="text-sm text-slate-600">
                      For fastest confirmation, send this summary directly to our shop email or
                      message our official Facebook page.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>

                      <a
                        href={SHOP_INFO.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-900 bg-white border border-blue-200 hover:border-blue-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Message on Facebook</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        Edit Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Juan Dela Cruz"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0917 123 4567"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Vehicle Year, Make &amp; Model
                    </label>
                    <input
                      id="booking-vehicle"
                      type="text"
                      value={form.vehicle}
                      onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                      placeholder="e.g. 2019 Toyota Vios 1.3"
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    />
                    {errors.vehicle && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.vehicle}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-sm font-semibold text-slate-800 mb-1.5"
                    >
                      Preferred Shop Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800 tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Symptoms, Mileage, or Questions
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share any noises, dashboard warning lights, or current odometer reading..."
                    className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 active:bg-red-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
                  >
                    Request Service Slot
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Taguig Location, Hours & Direct Channels */}
          <aside
            id="location"
            className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
          >
            <div>
              <p className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-1">
                Visit Our Workshop
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {SHOP_INFO.name}
              </h3>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">{SHOP_INFO.addressLine1}</p>
                  <p>{SHOP_INFO.addressLine2}</p>
                  <p className="text-xs text-slate-500 mt-1">{SHOP_INFO.landmark}</p>
                  <p className="font-mono text-xs text-slate-500 mt-1 tabular-nums">
                    {SHOP_INFO.coordinates}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-red-600 mt-0.5 shrink-0" aria-hidden="true" />
                <div className="w-full">
                  <p className="font-semibold text-slate-900 mb-2">Client Inquiries</p>
                  <ul className="divide-y divide-slate-200 border-t border-b border-slate-200">
                    {CONTACT_PERSONS.map((person) => (
                      <li
                        key={person.name}
                        className="py-2 flex items-center justify-between gap-3"
                      >
                        <span className="font-medium text-slate-800">{person.name}</span>
                        <a
                          href={person.telHref}
                          className="font-mono text-xs sm:text-sm font-semibold text-blue-900 hover:text-red-600 transition-colors tabular-nums whitespace-nowrap"
                        >
                          {person.displayPhone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-800 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Direct Email</p>
                  <a
                    href={`mailto:${SHOP_INFO.email}`}
                    className="text-blue-900 hover:text-red-600 transition-colors break-all"
                  >
                    {SHOP_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Shop Hours Table */}
            <div className="pt-5 border-t border-slate-200">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
                <Clock className="w-4 h-4 text-blue-800" aria-hidden="true" />
                <span>Service Bay Hours</span>
              </div>
              <dl className="divide-y divide-slate-200 text-sm">
                {SHOP_HOURS.map((row) => (
                  <div key={row.day} className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">{row.day}</dt>
                    <dd className="font-mono text-xs sm:text-sm font-medium text-slate-900 tabular-nums">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Action Links: Google Maps & Facebook Page */}
            <div className="pt-5 border-t border-slate-200 space-y-3">
              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
              </a>

              <a
                href={SHOP_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-red-600 hover:text-red-600 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Open Official Facebook Page</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
