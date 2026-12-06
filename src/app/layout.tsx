import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Khadam Ikhwanus S | Senior React Native & Fullstack Developer · Field & Media Specialist',
  description:
    'Static proof-of-work portfolio for Khadam Ikhwanus S: Senior React Native & Fullstack Developer, Field & Travel Specialist, and Aerial/Media Producer.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body
        data-mode="swe"
        className="font-sans antialiased selection:bg-sky-500/30 selection:text-white overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
