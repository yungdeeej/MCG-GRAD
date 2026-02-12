'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Phone, Menu, X } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToForm = () => {
    setMobileOpen(false);
    document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'border-b border-mcg-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="https://mcgcollege.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <Image
              src="/images/mcg-logo.png"
              alt="MCG Career College"
              width={180}
              height={48}
              className="h-10 sm:h-12 w-auto"
              priority
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:888-261-8999"
              className="flex items-center gap-2 text-sm text-mcg-gray hover:text-mcg-teal transition-colors"
            >
              <Phone size={16} />
              888-261-8999
            </a>
            <Button size="sm" onClick={scrollToForm}>
              Register Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="sm:hidden p-2 text-mcg-charcoal"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="sm:hidden pb-4 border-t border-mcg-border pt-4 flex flex-col gap-3">
            <a
              href="tel:888-261-8999"
              className="flex items-center gap-2 text-sm text-mcg-gray"
            >
              <Phone size={16} />
              888-261-8999
            </a>
            <Button size="sm" onClick={scrollToForm} className="w-full">
              Register Now
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
