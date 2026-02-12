import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Graduation 2026 | MCG Career College',
  description:
    'Register for the MCG Career College Graduation Ceremony 2026. Celebrate your achievement at SAIT Heritage Hall, Calgary on June 1, 2026.',
  openGraph: {
    title: 'Graduation 2026 | MCG Career College',
    description:
      'Register for the MCG Career College Graduation Ceremony 2026. Celebrate your achievement at SAIT Heritage Hall, Calgary.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-mcg-off-white text-mcg-charcoal">
        {children}
      </body>
    </html>
  );
}
