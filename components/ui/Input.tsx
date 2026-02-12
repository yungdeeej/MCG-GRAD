'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className="block text-sm font-body font-500 text-mcg-charcoal mb-1.5"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={`w-full h-12 px-4 border rounded-lg font-body text-mcg-charcoal placeholder:text-mcg-gray/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-mcg-orange focus:border-mcg-orange ${
            error
              ? 'border-mcg-error ring-1 ring-mcg-error'
              : 'border-mcg-border-dark'
          } ${className}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1 text-sm text-mcg-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
