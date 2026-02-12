'use client';

import React from 'react';
import { TICKET_PRICE } from '@/lib/validations';

interface OrderSummaryProps {
  guestTickets: number;
}

export default function OrderSummary({ guestTickets }: OrderSummaryProps) {
  const graduateTotal = TICKET_PRICE;
  const guestTotal = guestTickets * TICKET_PRICE;
  const total = graduateTotal + guestTotal;

  return (
    <div className="bg-mcg-light-gray rounded-lg p-5 font-body">
      <h4 className="font-heading font-600 text-mcg-dark mb-3">
        Order Summary
      </h4>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-mcg-charcoal">
          <span>Graduate Ticket (&times;1)</span>
          <span className="font-600">${graduateTotal.toFixed(2)}</span>
        </div>
        {guestTickets > 0 && (
          <div className="flex justify-between text-mcg-charcoal">
            <span>Guest Tickets (&times;{guestTickets})</span>
            <span className="font-600">${guestTotal.toFixed(2)}</span>
          </div>
        )}
        <div className="border-t border-mcg-border pt-2 mt-2">
          <div className="flex justify-between text-mcg-dark font-heading font-700 text-base">
            <span>Total</span>
            <span className="text-mcg-orange">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
