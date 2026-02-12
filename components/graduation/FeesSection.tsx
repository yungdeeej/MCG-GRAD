import React from 'react';
import { DollarSign, CalendarClock } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function FeesSection() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading text-2xl sm:text-3xl font-600 text-mcg-dark text-center mb-8">
          Registration &amp; Fees
        </h2>
        <Card dashed className="p-8 sm:p-10">
          {/* Highlight banner */}
          <div className="bg-mcg-orange-light rounded-lg p-6 space-y-4">
            <div className="flex items-start gap-3">
              <DollarSign size={20} className="text-mcg-orange mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-heading font-600 text-mcg-dark">Ticket Price</p>
                <p className="text-mcg-charcoal font-body">
                  $30.00 per person (Graduates and Guests)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarClock size={20} className="text-mcg-orange mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-heading font-600 text-mcg-dark">
                  Registration Deadline
                </p>
                <p className="text-mcg-charcoal font-body">May 01, 2026</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-mcg-orange mt-0.5 flex-shrink-0"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <div>
                <p className="font-heading font-600 text-mcg-dark">
                  Refund Policy
                </p>
                <p className="text-mcg-charcoal font-body">
                  All fees are non-refundable.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-mcg-gray font-body text-center">
            Please verify all information before submitting. MCG Career College
            is not responsible for incorrect or excess payments.
          </p>
        </Card>
      </div>
    </section>
  );
}
