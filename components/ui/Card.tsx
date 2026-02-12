import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  accentTop?: boolean;
  dashed?: boolean;
}

export default function Card({
  children,
  className = '',
  accentTop = false,
  dashed = false,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-card shadow-sm hover:shadow-md transition-shadow duration-200 ${
        accentTop ? 'border-t-4 border-t-mcg-orange' : ''
      } ${dashed ? 'border-2 border-dashed border-mcg-border-dark' : 'border border-mcg-border'} ${className}`}
    >
      {children}
    </div>
  );
}
