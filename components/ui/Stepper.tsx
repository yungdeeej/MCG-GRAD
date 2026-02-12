'use client';

import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export default function Stepper({
  value,
  onChange,
  min = 0,
  max = 10,
  label,
}: StepperProps) {
  return (
    <div className="flex items-center gap-4">
      {label && (
        <span className="text-sm font-body font-500 text-mcg-charcoal">
          {label}
        </span>
      )}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="stepper-btn"
          aria-label="Decrease guest tickets"
        >
          <Minus size={18} />
        </button>
        <span className="w-10 text-center text-lg font-heading font-600 text-mcg-charcoal tabular-nums">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="stepper-btn"
          aria-label="Increase guest tickets"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}
