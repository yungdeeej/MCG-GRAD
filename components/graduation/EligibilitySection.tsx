import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const requirements = [
  {
    title: 'Completion Window',
    description:
      'Program completion date must fall between May 2025 and May 2026.',
  },
  {
    title: 'Academic Status',
    description:
      'All required coursework and assignments must be submitted and graded.',
  },
  {
    title: 'Financial Status',
    description:
      'All tuition fees must be paid in full prior to registration.',
  },
  {
    title: 'Practicum',
    description:
      'Students currently on practicum may register; however, official diplomas will be issued only after all practicum requirements are verified.',
  },
];

export default function EligibilitySection() {
  return (
    <section className="py-16 sm:py-20 bg-mcg-teal-light">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-600 text-mcg-dark">
            Eligibility Requirements
          </h2>
          <p className="mt-3 text-mcg-gray font-body">
            To participate in the June 2026 ceremony, students must meet the
            following:
          </p>
        </div>
        <div className="space-y-5">
          {requirements.map((req) => (
            <div
              key={req.title}
              className="flex gap-4 bg-white rounded-card p-5 sm:p-6 shadow-sm"
            >
              <div className="flex-shrink-0 mt-0.5">
                <CheckCircle2 size={24} className="text-mcg-teal" />
              </div>
              <div>
                <h3 className="font-heading font-600 text-mcg-dark">
                  {req.title}
                </h3>
                <p className="mt-1 text-sm text-mcg-gray font-body">
                  {req.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
