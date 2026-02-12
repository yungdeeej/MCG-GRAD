import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'orange' | 'teal';
  className?: string;
}

export default function Badge({ children, variant = 'orange', className = '' }: BadgeProps) {
  const variants = {
    orange: 'bg-mcg-orange-light text-mcg-orange',
    teal: 'bg-mcg-teal-light text-mcg-teal',
  };

  return (
    <span
      className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-body font-500 ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
