'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Clock,
  Download,
  ArrowRight,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Footer from '@/components/graduation/Footer';

interface SessionData {
  customerEmail: string;
  studentName: string;
  program: string;
  guestCount: number;
  totalPaid: number;
}

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError('No session ID provided');
      setLoading(false);
      return;
    }

    fetch(`/api/checkout?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setSession(data);
        }
      })
      .catch(() => setError('Failed to load confirmation details'))
      .finally(() => setLoading(false));
  }, [sessionId]);

  const downloadCalendar = () => {
    const name = session?.studentName || 'Graduate';
    const event = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MCG Career College//Graduation 2026//EN',
      'BEGIN:VEVENT',
      'DTSTART:20260601T160000Z',
      'DTEND:20260601T200000Z',
      'SUMMARY:MCG Career College Graduation Ceremony 2026',
      `DESCRIPTION:Congratulations ${name}! MCG Career College Graduation Ceremony. Doors open at 10:00 AM MST.`,
      'LOCATION:SAIT Heritage Hall (Irene Lewis Atrium)\\, 1301 16 Ave NW\\, Calgary\\, AB',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([event], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mcg-graduation-2026.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <Card className="p-10 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-16 h-16 rounded-full bg-mcg-light-gray mx-auto" />
          <div className="h-6 bg-mcg-light-gray rounded w-3/4 mx-auto" />
          <div className="h-4 bg-mcg-light-gray rounded w-1/2 mx-auto" />
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-10 text-center">
        <p className="text-mcg-error font-body">{error}</p>
        <a
          href="/graduation"
          className="mt-4 inline-block text-mcg-teal hover:text-mcg-teal-hover font-body"
        >
          Return to registration
        </a>
      </Card>
    );
  }

  if (!session) return null;

  return (
    <Card className="p-8 sm:p-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-mcg-teal-light mb-4">
          <CheckCircle2 size={40} className="text-mcg-teal" />
        </div>
        <h1 className="font-heading text-3xl font-700 text-mcg-dark">
          You&apos;re All Set!
        </h1>
        <p className="mt-2 text-mcg-gray font-body text-lg">
          Your graduation registration is confirmed.
        </p>
      </div>

      {/* Summary */}
      <div className="bg-mcg-light-gray rounded-lg p-6 mb-8 space-y-3">
        <div className="flex justify-between text-sm font-body">
          <span className="text-mcg-gray">Name</span>
          <span className="font-600 text-mcg-dark">{session.studentName}</span>
        </div>
        <div className="flex justify-between text-sm font-body">
          <span className="text-mcg-gray">Program</span>
          <span className="font-600 text-mcg-dark">{session.program}</span>
        </div>
        <div className="flex justify-between text-sm font-body">
          <span className="text-mcg-gray">Graduate Ticket</span>
          <span className="font-600 text-mcg-dark">1</span>
        </div>
        {session.guestCount > 0 && (
          <div className="flex justify-between text-sm font-body">
            <span className="text-mcg-gray">Guest Tickets</span>
            <span className="font-600 text-mcg-dark">
              {session.guestCount}
            </span>
          </div>
        )}
        <div className="border-t border-mcg-border pt-2">
          <div className="flex justify-between font-body">
            <span className="font-600 text-mcg-dark">Total Paid</span>
            <span className="font-700 text-mcg-orange text-lg">
              ${session.totalPaid.toFixed(2)} CAD
            </span>
          </div>
        </div>
      </div>

      {/* Ceremony reminder */}
      <div className="bg-mcg-orange-light rounded-lg p-6 mb-8">
        <h3 className="font-heading font-600 text-mcg-dark mb-4">
          Ceremony Details
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm font-body">
            <Calendar size={18} className="text-mcg-orange" />
            <span className="text-mcg-charcoal">Monday, June 01, 2026</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-body">
            <MapPin size={18} className="text-mcg-orange" />
            <span className="text-mcg-charcoal">
              SAIT Heritage Hall (Irene Lewis Atrium)
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm font-body">
            <Clock size={18} className="text-mcg-orange" />
            <span className="text-mcg-charcoal">
              Doors Open: 10:00 AM MST
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="secondary" onClick={downloadCalendar}>
          <Download size={18} className="mr-2" />
          Add to Calendar
        </Button>
        <a href="https://mcgcollege.com">
          <Button variant="outline" className="w-full">
            Return to MCG Website
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </a>
      </div>
    </Card>
  );
}

export default function ConfirmationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-mcg-off-white">
      {/* Header */}
      <header className="bg-white border-b border-mcg-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center">
          <a
            href="https://mcgcollege.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/images/mcg-logo.png"
              alt="MCG Career College"
              width={180}
              height={48}
              className="h-10 sm:h-12 w-auto"
            />
          </a>
        </div>
      </header>

      <main className="flex-1 py-12 sm:py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <Suspense
            fallback={
              <Card className="p-10 text-center">
                <div className="animate-pulse space-y-4">
                  <div className="w-16 h-16 rounded-full bg-mcg-light-gray mx-auto" />
                  <div className="h-6 bg-mcg-light-gray rounded w-3/4 mx-auto" />
                  <div className="h-4 bg-mcg-light-gray rounded w-1/2 mx-auto" />
                </div>
              </Card>
            }
          >
            <ConfirmationContent />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
