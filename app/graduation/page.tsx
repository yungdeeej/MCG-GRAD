'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, X } from 'lucide-react';
import Header from '@/components/graduation/Header';
import HeroSection from '@/components/graduation/HeroSection';
import IntroSection from '@/components/graduation/IntroSection';
import CeremonyDetails from '@/components/graduation/CeremonyDetails';
import EligibilitySection from '@/components/graduation/EligibilitySection';
import FeesSection from '@/components/graduation/FeesSection';
import KidsPolicyAccordion from '@/components/graduation/KidsPolicyAccordion';
import RegistrationForm from '@/components/graduation/RegistrationForm';
import ContactSection from '@/components/graduation/ContactSection';
import Footer from '@/components/graduation/Footer';

function CancelledAlert() {
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (searchParams.get('cancelled') === 'true') {
      setShow(true);
    }
  }, [searchParams]);

  if (!show) return null;

  return (
    <div className="bg-mcg-orange-light border-b border-mcg-orange/20">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertCircle size={20} className="text-mcg-orange flex-shrink-0" />
          <p className="text-sm text-mcg-charcoal font-body">
            Payment was cancelled. Your form data has been preserved &mdash;
            you can try again.
          </p>
        </div>
        <button
          onClick={() => setShow(false)}
          className="text-mcg-gray hover:text-mcg-charcoal transition-colors"
          aria-label="Dismiss"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

export default function GraduationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <Suspense fallback={null}>
        <CancelledAlert />
      </Suspense>

      <main className="flex-1">
        <HeroSection />
        <IntroSection />
        <CeremonyDetails />
        <EligibilitySection />
        <FeesSection />
        <KidsPolicyAccordion />
        <RegistrationForm />
      </main>

      <ContactSection />
      <Footer />
    </div>
  );
}
