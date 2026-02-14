import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Valentine\'s Card Generator',
  description: '💝 Create personalized Valentine\'s Day love cards with confetti!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
