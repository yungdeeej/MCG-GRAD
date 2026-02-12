'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Stepper from '@/components/ui/Stepper';
import OrderSummary from './OrderSummary';
import {
  registrationSchema,
  RegistrationFormData,
  PROGRAMS,
  TICKET_PRICE,
} from '@/lib/validations';

export default function RegistrationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDeadlinePassed = new Date() > new Date('2026-05-01T23:59:59');

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isValid },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      studentId: '',
      email: '',
      phone: '',
      programName: '',
      completionDate: '',
      guestTickets: 0,
      acknowledgmentEligibility: false,
      acknowledgmentRefund: false,
      acknowledgmentPolicy: false,
    },
  });

  const guestTickets = watch('guestTickets');

  const onSubmit = async (data: RegistrationFormData) => {
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Something went wrong');
      }

      // Redirect to Stripe Checkout
      window.location.href = result.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
      setSubmitting(false);
    }
  };

  if (isDeadlinePassed) {
    return (
      <section id="registration-form" className="py-16 sm:py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 sm:p-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mcg-orange-light mb-6">
              <AlertCircle size={32} className="text-mcg-orange" />
            </div>
            <h2 className="font-heading text-2xl font-600 text-mcg-dark">
              Registration Closed
            </h2>
            <p className="mt-4 text-mcg-gray font-body">
              The registration deadline of May 01, 2026 has passed. If you have
              questions about your eligibility, please contact us.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:888-261-8999"
                className="text-mcg-teal hover:text-mcg-teal-hover font-body"
              >
                888-261-8999
              </a>
              <a
                href="mailto:careerservices@mcgcollege.com"
                className="text-mcg-teal hover:text-mcg-teal-hover font-body"
              >
                careerservices@mcgcollege.com
              </a>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="registration-form" className="py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-600 text-mcg-dark">
            Graduation Registration Form
          </h2>
          <p className="mt-3 text-mcg-gray font-body">
            Complete the form below to secure your seat.
          </p>
        </div>

        <Card className="p-6 sm:p-10">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Section A: Personal & Program Info */}
            <div className="mb-8">
              <h3 className="font-heading text-lg font-600 text-mcg-dark mb-6 pb-2 border-b border-mcg-border">
                Personal &amp; Program Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="First Name"
                  placeholder="Enter your first name"
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label="Last Name"
                  placeholder="Enter your last name"
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
                <Input
                  label="Student ID"
                  placeholder="Enter your student ID"
                  error={errors.studentId?.message}
                  {...register('studentId')}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(403) 555-0123"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <div className="w-full">
                  <label
                    htmlFor="program-name"
                    className="block text-sm font-body font-500 text-mcg-charcoal mb-1.5"
                  >
                    Program Name
                  </label>
                  <select
                    id="program-name"
                    className={`w-full h-12 px-4 border rounded-lg font-body text-mcg-charcoal bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-mcg-orange focus:border-mcg-orange ${
                      errors.programName
                        ? 'border-mcg-error ring-1 ring-mcg-error'
                        : 'border-mcg-border-dark'
                    }`}
                    {...register('programName')}
                  >
                    <option value="">Select your program</option>
                    {PROGRAMS.map((program) => (
                      <option key={program} value={program}>
                        {program}
                      </option>
                    ))}
                  </select>
                  {errors.programName && (
                    <p className="mt-1 text-sm text-mcg-error" role="alert">
                      {errors.programName.message}
                    </p>
                  )}
                </div>
                <div className="w-full">
                  <label
                    htmlFor="completion-date"
                    className="block text-sm font-body font-500 text-mcg-charcoal mb-1.5"
                  >
                    Completion Date
                  </label>
                  <input
                    type="month"
                    id="completion-date"
                    min="2025-05"
                    max="2026-05"
                    className={`w-full h-12 px-4 border rounded-lg font-body text-mcg-charcoal bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-mcg-orange focus:border-mcg-orange ${
                      errors.completionDate
                        ? 'border-mcg-error ring-1 ring-mcg-error'
                        : 'border-mcg-border-dark'
                    }`}
                    {...register('completionDate')}
                  />
                  {errors.completionDate && (
                    <p className="mt-1 text-sm text-mcg-error" role="alert">
                      {errors.completionDate.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section B: Tickets */}
            <div className="mb-8">
              <h3 className="font-heading text-lg font-600 text-mcg-dark mb-6 pb-2 border-b border-mcg-border">
                Tickets
              </h3>

              {/* Graduate Ticket */}
              <div className="flex items-center justify-between p-4 bg-mcg-orange-light rounded-lg mb-4">
                <div>
                  <p className="font-heading font-600 text-mcg-dark">
                    Graduate Ticket
                  </p>
                  <p className="text-sm text-mcg-gray font-body">
                    Inclusive of one gown
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-heading font-600 text-mcg-dark">
                    1 &times; ${TICKET_PRICE.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Guest Tickets */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-mcg-light-gray rounded-lg mb-6 gap-4">
                <div>
                  <p className="font-heading font-600 text-mcg-dark">
                    Guest Tickets
                  </p>
                  <p className="text-sm text-mcg-gray font-body">
                    ${TICKET_PRICE.toFixed(2)} per guest
                  </p>
                </div>
                <Controller
                  name="guestTickets"
                  control={control}
                  render={({ field }) => (
                    <Stepper
                      value={field.value}
                      onChange={field.onChange}
                      min={0}
                      max={10}
                    />
                  )}
                />
              </div>

              {/* Order Summary */}
              <OrderSummary guestTickets={guestTickets} />
            </div>

            {/* Section C: Acknowledgments */}
            <div className="mb-8">
              <h3 className="font-heading text-lg font-600 text-mcg-dark mb-6 pb-2 border-b border-mcg-border">
                Acknowledgments
              </h3>
              <div className="space-y-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="custom-checkbox mt-0.5"
                    {...register('acknowledgmentEligibility')}
                  />
                  <span className="text-sm text-mcg-charcoal font-body">
                    I confirm my graduation date is between May 2025 &ndash; May
                    2026.
                  </span>
                </label>
                {errors.acknowledgmentEligibility && (
                  <p className="text-sm text-mcg-error ml-8" role="alert">
                    {errors.acknowledgmentEligibility.message}
                  </p>
                )}

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="custom-checkbox mt-0.5"
                    {...register('acknowledgmentRefund')}
                  />
                  <span className="text-sm text-mcg-charcoal font-body">
                    I understand all fees are non-refundable.
                  </span>
                </label>
                {errors.acknowledgmentRefund && (
                  <p className="text-sm text-mcg-error ml-8" role="alert">
                    {errors.acknowledgmentRefund.message}
                  </p>
                )}

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="custom-checkbox mt-0.5"
                    {...register('acknowledgmentPolicy')}
                  />
                  <span className="text-sm text-mcg-charcoal font-body">
                    I agree with the Kids Policy and venue regulations.
                  </span>
                </label>
                {errors.acknowledgmentPolicy && (
                  <p className="text-sm text-mcg-error ml-8" role="alert">
                    {errors.acknowledgmentPolicy.message}
                  </p>
                )}
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-mcg-error/20 rounded-lg flex items-start gap-3">
                <AlertCircle size={20} className="text-mcg-error flex-shrink-0 mt-0.5" />
                <p className="text-sm text-mcg-error font-body">{error}</p>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              loading={submitting}
              className="w-full sm:w-auto"
            >
              Submit &amp; Complete Payment &rarr;
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
