export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'engine' | 'brakes' | 'aircon' | 'body';
  categoryLabel: string;
  turnaround: string;
  summary: string;
  checklist: string[];
  image?: string;
  imageAlt?: string;
  featuredSpan?: 'wide' | 'standard';
}

export interface EstimatorOption {
  id: string;
  label: string;
  category: string;
  durationByVehicle: Record<VehicleClass, string>;
  summary: string;
  includedChecks: string[];
  recommendedFor: string;
}

export type VehicleClass = 'sedan' | 'suv' | 'van';

export interface CustomerReview {
  id: string;
  name: string;
  date: string;
  source: string;
  quote: string;
}

export const SHOP_INFO = {
  name: 'Manalo Auto Care Services',
  shortName: 'Manalo Auto Care',
  acronym: 'MACS',
  tagline: 'Your Trusted One-Stop Auto Repair Shop in Taguig City',
  motto: 'Delivering Exceptional Result!',
  heroIntro:
    "Whether your vehicle needs routine maintenance, repainting, body repairs, or major mechanical work, we've got you covered.",
  commitment:
    'At MACS, we are committed to providing quality workmanship, reliable service, and exceptional results for every vehicle.',
  facebookStats: '3,011+ Facebook Followers · Taguig City',
  addressLine1: '24 Bagong Calzada Street',
  addressLine2: 'Ususan, Taguig City, Metro Manila, Philippines',
  landmark: 'Near Levi B. Mariano Ave · Ususan Area',
  coordinates: '14.5338° N, 121.0705° E',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=14.5338256,121.0705336',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61567187304098',
  email: 'manaloautocareservices@gmail.com',
  logoPath: '/assets/aistudio/Screenshot_2026-12-03_151843_e9b5ae0a.png',
  facebookFeaturedImage: '/assets/facebook/featured_fb.jpg',
  heroImage: '/src/assets/images/hero_workshop_bay_branded_1796614615379.jpg',
};

export interface ContactPerson {
  name: string;
  displayPhone: string;
  telHref: string;
}

export const CONTACT_PERSONS: ContactPerson[] = [
  { name: 'Juvy Manalo', displayPhone: '0939 954 5474', telHref: 'tel:+639399545474' },
  { name: 'Jane Garcia', displayPhone: '0948 051 5438', telHref: 'tel:+639480515438' },
  { name: 'Carlos Mones', displayPhone: '0993 007 4362', telHref: 'tel:+639930074362' },
];

export const CORE_SERVICES_HIGHLIGHT = [
  { label: 'Washover & Repainting', filter: 'body' as const },
  { label: 'Auto Body Repair', filter: 'body' as const },
  { label: 'Engine Diagnosis & Repair', filter: 'engine' as const },
  { label: 'Car Aircon Cleaning & Repair', filter: 'aircon' as const },
  { label: 'PMS & Oil Change', filter: 'engine' as const },
  { label: 'Exterior, Interior & Engine Detailing', filter: 'body' as const },
];

export const HERO_CAPABILITIES = [
  {
    title: 'PMS & Oil Change',
    detail: 'Routine synthetic oil, OEM filters & 32-point safety inspection',
  },
  {
    title: 'Washover & Auto Body',
    detail: 'Color-matched repainting, dent pulling & panel restoration',
  },
  {
    title: 'Engine Diagnosis & Repair',
    detail: 'OBD-II fault scanning, tune-ups & major mechanical work',
  },
  {
    title: 'Aircon & Full Detailing',
    detail: 'Aircon cleaning/recharge plus exterior, interior & engine detailing',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'washover-repainting',
    number: '01',
    title: 'Washover & Repainting',
    category: 'body',
    categoryLabel: 'Body & Paint',
    turnaround: '2–5 days',
    summary:
      'Restore factory-fresh shine with computerized color matching, smooth prep sanding, and durable clearcoat finishing for panels or full vehicles.',
    checklist: [
      'Full-body washover or single-panel repainting',
      'Computerized color matching & primer sealing',
      'Deep clearcoat buffing & scratch removal',
    ],
    image: '/src/assets/images/service_body_paint_macs_1796618384309.jpg',
    imageAlt: 'Manalo Auto Care Services paint technician inspecting freshly painted red sedan panel',
    featuredSpan: 'wide',
  },
  {
    id: 'engine-diagnosis-repair',
    number: '02',
    title: 'Engine Diagnosis & Repair',
    category: 'engine',
    categoryLabel: 'Engine & PMS',
    turnaround: '1–4 hours',
    summary:
      'Pinpoint check-engine warnings, misfires, overheating, and power loss using live OBD-II telemetry before recommending parts or overhaul work.',
    checklist: [
      'Full ECU & transmission fault code scan',
      'Throttle body, MAF sensor & fuel injector service',
      'Timing belt/chain, gasket & top-overhaul repairs',
    ],
    image: '/src/assets/images/service_engine_diagnostics_branded_1796614613874.jpg',
    imageAlt: 'Manalo Auto Care Services technician running digital OBD-II engine diagnostics',
    featuredSpan: 'standard',
  },
  {
    id: 'pms-oil-change',
    number: '03',
    title: 'PMS & Oil Change',
    category: 'engine',
    categoryLabel: 'Engine & PMS',
    turnaround: '60–90 mins',
    summary:
      'Keep your daily driver dependable with scheduled 5,000 km to 40,000 km preventive maintenance, quality lubricants, and genuine replacement filters.',
    checklist: [
      'Fully synthetic or semi-synthetic motor oil & OEM filter',
      'Air, cabin & fuel filter inspection and replacement',
      'Coolant, brake & power steering fluid check',
    ],
    image: '/src/assets/images/service_oil_pms_1796613858206.jpg',
    imageAlt: 'Fresh synthetic motor oil poured into an engine during scheduled PMS & oil change',
    featuredSpan: 'standard',
  },
  {
    id: 'car-aircon',
    number: '04',
    title: 'Car Aircon Cleaning & Repair',
    category: 'aircon',
    categoryLabel: 'Aircon & Electrical',
    turnaround: '2–4 hours',
    summary:
      'Stay cool in heavy Metro Manila traffic with thorough evaporator cleaning, pressurized nitrogen leak checks, compressor repair, and accurate recharge.',
    checklist: [
      'Nitrogen leak testing & manifold pressure diagnostics',
      'Evaporator, condenser & cabin blower cleaning',
      'Compressor repair & R134a refrigerant recovery/recharge',
    ],
    image: '/src/assets/images/service_ac_detailing_branded_1796614614895.jpg',
    imageAlt: 'Manalo Auto Care Services technician operating car aircon recovery station',
    featuredSpan: 'wide',
  },
  {
    id: 'exterior-interior-engine-detailing',
    number: '05',
    title: 'Exterior, Interior & Engine Detailing',
    category: 'body',
    categoryLabel: 'Body & Detailing',
    turnaround: 'Half day – 1 day',
    summary:
      'Deep-clean cabin surfaces, safely degrease engine bays, and machine-polish exterior paintwork so your vehicle looks and feels brand new inside and out.',
    checklist: [
      'Multi-stage exterior paint correction & wax protection',
      'Deep interior vacuuming, upholstery & ceiling sanitation',
      'Safe low-moisture engine bay degreasing & dressing',
    ],
    image: '/src/assets/images/service_detailing_macs_1796618382643.jpg',
    imageAlt: 'Manalo Auto Care Services specialist polishing a metallic blue SUV hood',
    featuredSpan: 'wide',
  },
  {
    id: 'brakes-underchassis',
    number: '06',
    title: 'Brakes, Suspension & Underchassis',
    category: 'brakes',
    categoryLabel: 'Mechanical & Chassis',
    turnaround: '1.5–3 hours',
    summary:
      'Eliminate brake squeal, steering vibration, and rough-road clunks with precision rotor resurfacing, pad replacement, and suspension overhaul.',
    checklist: [
      'Brake pad, shoe & ventilated rotor servicing',
      'Shock absorbers, coil springs & stabilizer links',
      'Ball joints, tie rod ends & wheel bearing repair',
    ],
    image: '/src/assets/images/service_brake_suspension_branded_1796614613922.jpg',
    imageAlt: 'Manalo Auto Care Services mechanic inspecting brake rotor and suspension assembly',
    featuredSpan: 'standard',
  },
  {
    id: 'auto-body-repair',
    number: '07',
    title: 'Auto Body Repair & Dent Restoration',
    category: 'body',
    categoryLabel: 'Body & Paint',
    turnaround: '1–4 days',
    summary:
      'Repair dents, bumper scrapes, fender creases, and collision damage with clean metal straightening, panel gap alignment, and rustproofing.',
    checklist: [
      'Dent pulling & bumper/fender panel straightening',
      'Door alignment, hinges & weatherstrip refitting',
      'Underbody anti-rust treatment & seam sealing',
    ],
  },
  {
    id: 'transmission-electrical',
    number: '08',
    title: 'Transmission, Clutch & Electrical',
    category: 'brakes',
    categoryLabel: 'Mechanical & Chassis',
    turnaround: '2–6 hours',
    summary:
      'Automatic/CVT fluid exchange, clutch kit replacement, battery load testing, and alternator or starter repairs for reliable daily starts.',
    checklist: [
      'ATF / CVT transmission fluid exchange & filter service',
      'Clutch disc, pressure plate & release bearing work',
      'Battery, alternator & starter electrical diagnostics',
    ],
  },
];

export const VEHICLE_CLASSES: { id: VehicleClass; label: string; examples: string }[] = [
  { id: 'sedan', label: 'Sedan / Hatchback', examples: 'Vios, Mirage, City, Civic, Wigo' },
  { id: 'suv', label: 'SUV / Pickup / MPV', examples: 'Fortuner, Montero, Innova, Hilux, Xpander' },
  { id: 'van', label: 'Van / Commercial', examples: 'Hiace, Urvan, L300, Traviz' },
];

export const ESTIMATOR_PACKAGES: EstimatorOption[] = [
  {
    id: 'pms-oil',
    label: 'PMS & Oil Change (5k / 10k / 20k km)',
    category: 'PMS & Oil Change',
    durationByVehicle: { sedan: '60–90 mins', suv: '75–105 mins', van: '90–120 mins' },
    summary: 'Complete scheduled preventive maintenance with fresh engine oil, OEM filter, and multi-point safety inspection.',
    recommendedFor: 'Daily city commuters & family cars due for scheduled mileage service',
    includedChecks: [
      'Drain & replace engine oil (Semi or Fully Synthetic)',
      'Install new OEM-grade oil filter & drain plug gasket',
      'Clean or replace air & cabin air filters',
      'Inspect brake pads, belts, hoses & battery health',
      'Top up coolant, brake fluid & windshield washer',
    ],
  },
  {
    id: 'washover-body',
    label: 'Washover, Repainting & Auto Body Repair',
    category: 'Washover & Repainting',
    durationByVehicle: { sedan: '2–4 days', suv: '3–5 days', van: '4–6 days' },
    summary: 'Panel or full-vehicle dent straightening, color-matched repainting, and clearcoat finishing.',
    recommendedFor: 'Faded clearcoat, bumper scrapes, door dents, or collision restoration',
    includedChecks: [
      'Panel-by-panel dent, scratch & rust assessment',
      'Body filler shaping, primer sealing & wet sanding',
      'Computerized color-matched paint & clearcoat spray',
      'Post-cure buffing, polishing & panel gap alignment',
      'Complimentary post-repair exterior wash before release',
    ],
  },
  {
    id: 'detailing',
    label: 'Exterior, Interior & Engine Detailing',
    category: 'Exterior, Interior & Engine Detailing',
    durationByVehicle: { sedan: '4–6 hours', suv: '5–8 hours', van: '6–8 hours' },
    summary: 'Complete inside-out restoration covering paint gloss, cabin deep cleaning, and safe engine bay degreasing.',
    recommendedFor: 'Cars needing deep cabin odor/stain removal, swirl correction, or resale prep',
    includedChecks: [
      'Multi-step exterior wash, clay decontamination & machine polish',
      'Protective wax or sealant application for UV & rain defense',
      'Deep interior vacuum, seats, carpets & dashboard dressing',
      'Air vent & cabin surface sanitization',
      'Careful engine bay degreasing & trim conditioning',
    ],
  },
  {
    id: 'aircon-care',
    label: 'Car Aircon Cleaning & Repair',
    category: 'Car Aircon Cleaning & Repair',
    durationByVehicle: { sedan: '2–3 hours', suv: '2.5–3.5 hours', van: '3–4.5 hours' },
    summary: 'Restore ice-cold cabin cooling with pressure testing, evaporator/condenser cleaning, and precise refrigerant charging.',
    recommendedFor: 'Weak airflow, warm air in traffic, or musty smell from vents',
    includedChecks: [
      'High & low side compressor pressure diagnostics',
      'Nitrogen leak check on evaporator, hoses & O-rings',
      'Evaporator, condenser & blower motor cleaning',
      'Vacuum moisture and recharge R134a refrigerant to spec',
      'Cabin filter inspection & vent temperature check',
    ],
  },
  {
    id: 'engine-diagnosis',
    label: 'Engine Diagnosis, Brakes & Mechanical Repair',
    category: 'Engine Diagnosis & Repair',
    durationByVehicle: { sedan: '1–3 hours', suv: '1.5–3 hours', van: '2–4 hours' },
    summary: 'OBD-II live computer scan paired with physical lift inspection for warning lights, rough idle, or brake/chassis noise.',
    recommendedFor: 'Check-engine lights, starting trouble, brake squeal, or suspension knocks',
    includedChecks: [
      'Read stored & pending OBD-II diagnostic fault codes',
      'Inspect ignition coils, spark plugs, sensors & battery load',
      'Measure brake pads, rotors & inspect underchassis bushings',
      'Check for oil, coolant & transmission fluid leaks',
      'Provide written itemized estimate before any repair',
    ],
  },
];

export const SHOP_STANDARDS = [
  {
    number: '01',
    title: 'Clear Estimates Before Work Starts',
    description:
      'Every mechanical, aircon, or body repair begins with a written inspection breakdown. You approve parts and labor upfront with zero surprise add-ons.',
  },
  {
    number: '02',
    title: 'Old Parts Returned & Clean Finish',
    description:
      'Replaced filters, pads, or components are shown back to you on pickup, and repainted or repaired units receive a thorough wash before release.',
  },
  {
    number: '03',
    title: 'True One-Stop Taguig Convenience',
    description:
      'From 5,000 km oil changes and OBD-II engine work to washover repainting and full detailing, handle every service under one trusted roof.',
  },
];

export const SUPPORTED_BRANDS = [
  'Toyota',
  'Mitsubishi',
  'Honda',
  'Nissan',
  'Hyundai',
  'Kia',
  'Suzuki',
  'Ford',
  'Isuzu',
  'Mazda',
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'fb-1',
    name: 'Eriq Cornelio',
    date: 'November 12, 2025',
    source: 'Facebook Recommendation',
    quote:
      'Sir Archie was really accommodating, and very professional! Totoo sya sa turnaround time na binigay nya saken (3 days sabe nya but got mine after 2 days lang). Mabilis, pero malinis at maayos ang pagkakagawa! Parang hindi nagasgasan at all. When I arrived to pick up my unit, I witnessed how thorough they washed my car after the repair. Overall, super satisfied po sa service! Parang brand new ulit.',
  },
  {
    id: 'fb-2',
    name: 'Gerald Edrick Delos Santos',
    date: 'November 15, 2025',
    source: 'Facebook Recommendation',
    quote:
      'Panalo dito sa Manalo. Maayos at on time sa schedule. Madali kausap at aasikasuhin nila lahat ng question at request. Salamat sa buong team ng Manalo Auto Care Services.',
  },
  {
    id: 'fb-3',
    name: 'Sherine Moreno',
    date: 'December 5, 2024',
    source: 'Facebook Recommendation',
    quote:
      'Recommended! Ang bait po ng mga tao and hindi po mahal mag price at quality pati ang gawa + mabilis rin po sila gumawa.',
  },
  {
    id: 'fb-4',
    name: 'Dowell Dela Vega',
    date: 'January 5, 2025',
    source: 'Facebook Recommendation',
    quote:
      'Thank you sir Archie and the Team. Quality at mabilis gumawa. Khit inabot na ng sunday ng maggagabi na e push pa din basta maserve lang nila yung commitment nila. Ang daling kausap.',
  },
  {
    id: 'fb-5',
    name: 'San Cho',
    date: 'December 22, 2024',
    source: 'Facebook Recommendation',
    quote:
      'Grabe sira ng sasakyan ko, pero believe me, kuya Archie saved the day. I was busy that time when I sent my car to be fixed, and kuya archie delivered as promised. Making them trustworthy auto repair shop.',
  },
  {
    id: 'fb-6',
    name: 'Zhe Edna',
    date: 'September 20, 2025',
    source: 'Facebook Recommendation',
    quote:
      'Kudos to the auto care team who service our auto with love and care - huge shoutout to all the accommodating staff and admins. Highly Recommended.',
  },
  {
    id: 'fb-7',
    name: 'Kuya Byaherong Mangyan',
    date: 'October 25, 2024',
    source: 'Facebook Recommendation',
    quote:
      'Yes na yes highly recommended maayos gumawa at d masyado mahal maningil tulad ng iba. Solid si boss Archie napaka dali kausap.. good job sir. Thank you sa pag ayos ng unit ko.',
  },
  {
    id: 'fb-8',
    name: 'Lyn Depol Tatel',
    date: 'November 4, 2025',
    source: 'Facebook Recommendation',
    quote:
      'Highly recommended at ang bait ng Team Manalo. God bless u more po.',
  },
  {
    id: 'fb-9',
    name: 'Monique Buena',
    date: 'March 20',
    source: 'Facebook Recommendation',
    quote: 'Fast, easy and smooth transaction.',
  },
];

export const SHOP_HOURS = [
  { day: 'Monday – Friday', hours: '08:00 AM – 05:00 PM' },
  { day: 'Saturday', hours: '08:00 AM – 05:00 PM' },
  { day: 'Sunday', hours: 'By Prior Appointment' },
];
