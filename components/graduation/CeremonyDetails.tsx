import React from 'react';
import { Calendar, MapPin, Map, Clock } from 'lucide-react';
import Card from '@/components/ui/Card';

const details = [
  {
    icon: Calendar,
    label: 'Date',
    value: 'Monday, June 01, 2026',
  },
  {
    icon: MapPin,
    label: 'Venue',
    value: 'SAIT, Irene Lewis Atrium (Heritage Hall)',
  },
  {
    icon: Map,
    label: 'Address',
    value: '1301 16 Ave NW, Calgary, AB',
    link: {
      text: 'View on Google Maps \u2192',
      href: 'https://www.google.com/maps/place/SAIT/@51.0644,-114.0892,17z',
    },
  },
  {
    icon: Clock,
    label: 'Doors Open',
    value: '10:00 AM MST',
  },
];

export default function CeremonyDetails() {
  return (
    <section className="pb-16 sm:pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Card accentTop className="p-8 sm:p-10">
          <h2 className="font-heading text-2xl font-600 text-mcg-dark mb-8 text-center">
            Ceremony Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {details.map((item) => (
              <div key={item.label} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-mcg-teal-light flex items-center justify-center">
                  <item.icon size={20} className="text-mcg-teal" />
                </div>
                <div>
                  <p className="text-sm text-mcg-gray font-body">{item.label}</p>
                  <p className="text-base font-body font-600 text-mcg-dark">
                    {item.value}
                  </p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-mcg-teal hover:text-mcg-teal-hover transition-colors mt-1 inline-block"
                    >
                      {item.link.text}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
