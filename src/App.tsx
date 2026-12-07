/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookingAndLocation } from './components/BookingAndLocation';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServiceEstimator } from './components/ServiceEstimator';
import { ServicesSection } from './components/ServicesSection';
import { TrustAndReviews } from './components/TrustAndReviews';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedVehicleNote, setSelectedVehicleNote] = useState('');

  const scrollToBooking = () => {
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setSelectedVehicleNote('');
    scrollToBooking();
  };

  const handleApplyEstimate = (serviceTitle: string, vehicleClassLabel: string) => {
    setSelectedService(serviceTitle);
    setSelectedVehicleNote(vehicleClassLabel);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onBookClick={scrollToBooking} />
      <main className="flex-1">
        <HeroSection onScheduleClick={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <ServiceEstimator onApplyEstimate={handleApplyEstimate} />
        <TrustAndReviews />
        <BookingAndLocation
          preselectedService={selectedService}
          preselectedVehicleNote={selectedVehicleNote}
        />
      </main>
      <Footer />
    </div>
  );
}
