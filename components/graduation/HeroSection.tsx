'use client';

import React from 'react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function HeroSection() {
  const scrollToForm = () => {
    document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(30, 30, 30, 0.85) 0%, rgba(232, 117, 26, 0.7) 100%)',
        }}
      />

      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-2 border-white" />
        <div className="absolute bottom-20 right-20 w-60 h-60 rounded-full border-2 border-white" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full border border-white" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto py-16">
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-700 text-white animate-fade-up">
          Graduation Ceremony 2026
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-white/90 font-body animate-fade-up animate-delay-200">
          MCG Career College
        </p>
        <div className="mt-6 animate-slide-in animate-delay-200">
          <Badge variant="orange" className="text-base px-6 py-2.5">
            Monday, June 1, 2026 &middot; SAIT Heritage Hall, Calgary
          </Badge>
        </div>
        <div className="mt-8 animate-fade-up animate-delay-400">
          <Button size="lg" onClick={scrollToForm}>
            Register Now &rarr;
          </Button>
        </div>
      </div>
    </section>
  );
}
