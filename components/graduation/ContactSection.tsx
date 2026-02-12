import React from 'react';
import { Phone, Mail, HelpCircle } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="py-16 sm:py-20 bg-mcg-dark">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-mcg-orange/20 mb-6">
          <HelpCircle size={28} className="text-mcg-orange" />
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-600 text-white">
          Need Help?
        </h2>
        <p className="mt-4 text-white/70 font-body text-lg">
          Have questions about your eligibility? We&apos;re here to help!
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="tel:888-261-8999"
            className="flex items-center gap-2 text-mcg-teal hover:text-mcg-teal-hover transition-colors font-body text-lg"
          >
            <Phone size={20} />
            888-261-8999
          </a>
          <a
            href="mailto:careerservices@mcgcollege.com"
            className="flex items-center gap-2 text-mcg-teal hover:text-mcg-teal-hover transition-colors font-body text-lg"
          >
            <Mail size={20} />
            careerservices@mcgcollege.com
          </a>
        </div>
      </div>
    </section>
  );
}
