'use client';

import React, { useState } from 'react';
import { Users, ChevronDown } from 'lucide-react';

const policies = [
  {
    title: 'Supervision',
    text: 'Children under 12 must be accompanied by an adult guest at all times.',
  },
  {
    title: 'Seating',
    text: 'Kids are not permitted to sit with graduates; they must remain in guest seating with a supervising adult.',
  },
  {
    title: 'Young Children',
    text: 'For children under 5, if they become restless or vocal, the supervising adult should step into the atrium lobby to maintain the formal atmosphere.',
  },
  {
    title: 'Tickets',
    text: 'A standard ticket ($30) is required for every guest, regardless of age, to ensure venue capacity compliance.',
  },
];

export default function KidsPolicyAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <section className="pb-16 sm:pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setOpen(!open)}
          className="w-full bg-white border border-mcg-border rounded-card p-6 flex items-center justify-between hover:shadow-md transition-all duration-200"
          aria-expanded={open}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-mcg-orange-light flex items-center justify-center">
              <Users size={20} className="text-mcg-orange" />
            </div>
            <h2 className="font-heading text-xl font-600 text-mcg-dark">
              Kids &amp; Family Policy
            </h2>
          </div>
          <ChevronDown
            size={24}
            className={`text-mcg-gray transition-transform duration-200 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {open && (
          <div className="bg-white border border-t-0 border-mcg-border rounded-b-card px-6 pb-6 space-y-4 -mt-1">
            {policies.map((policy) => (
              <div key={policy.title} className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-mcg-orange mt-2.5 flex-shrink-0" />
                <div>
                  <p className="font-heading font-600 text-mcg-dark text-sm">
                    {policy.title}
                  </p>
                  <p className="text-sm text-mcg-gray font-body mt-0.5">
                    {policy.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
