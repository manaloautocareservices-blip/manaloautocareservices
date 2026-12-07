import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Wrench } from 'lucide-react';
import {
  ESTIMATOR_PACKAGES,
  VEHICLE_CLASSES,
  type VehicleClass,
} from '../data/shopData';

interface ServiceEstimatorProps {
  onApplyEstimate: (serviceTitle: string, vehicleClassLabel: string) => void;
}

export function ServiceEstimator({ onApplyEstimate }: ServiceEstimatorProps) {
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('sedan');
  const [packageId, setPackageId] = useState<string>(ESTIMATOR_PACKAGES[0].id);

  const selectedPackage =
    ESTIMATOR_PACKAGES.find((item) => item.id === packageId) || ESTIMATOR_PACKAGES[0];
  const selectedVehicle =
    VEHICLE_CLASSES.find((item) => item.id === vehicleClass) || VEHICLE_CLASSES[0];
  const estimatedDuration = selectedPackage.durationByVehicle[vehicleClass];

  return (
    <section
      id="estimator"
      className="bg-[#0B1533] text-white py-16 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-red-400 mb-2">
            Interactive Inspection Planner
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
            Check What Your Vehicle Needs Before You Drive In
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Select your vehicle class and mileage interval or symptom to review our exact mechanic
            checklist and expected bay turnaround time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-slate-200 mb-3">
                1. Vehicle Type
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {VEHICLE_CLASSES.map((vc) => {
                  const active = vc.id === vehicleClass;
                  return (
                    <button
                      key={vc.id}
                      type="button"
                      onClick={() => setVehicleClass(vc.id)}
                      className={`text-left px-4 py-3 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                        active
                          ? 'bg-blue-900/70 border-blue-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm">{vc.label}</span>
                        <span className="text-xs text-slate-400 truncate max-w-[180px]">
                          {vc.examples}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-200 mb-3">
                2. Maintenance Milestone or Symptom
              </p>
              <div className="space-y-2">
                {ESTIMATOR_PACKAGES.map((pkg) => {
                  const active = pkg.id === packageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPackageId(pkg.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                        active
                          ? 'bg-red-600 border-red-500 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="font-semibold text-sm block">{pkg.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Inspection Breakdown */}
          <div className="lg:col-span-7 bg-[#0F1D44] rounded-2xl border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <p className="text-xs font-medium text-blue-300 mb-1">
                    {selectedVehicle.label} · {selectedPackage.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {selectedPackage.label}
                  </h3>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-xs text-slate-400">Estimated Bay Time</p>
                  <p className="inline-flex items-center gap-1.5 font-mono text-lg font-semibold text-red-400 tabular-nums mt-0.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {estimatedDuration}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedPackage.summary}
              </p>

              <p className="mt-2 text-xs sm:text-sm text-blue-200">
                Recommended for: {selectedPackage.recommendedFor}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                  Included Mechanic Inspection Steps
                </p>
                <ul className="space-y-3">
                  {selectedPackage.includedChecks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-100"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-red-400 mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <Wrench className="w-4 h-4 text-blue-300 shrink-0" aria-hidden="true" />
                <span>Written parts &amp; labor estimate provided before repair work starts.</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onApplyEstimate(selectedPackage.category, selectedVehicle.label)
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Lock In This Checkup</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
