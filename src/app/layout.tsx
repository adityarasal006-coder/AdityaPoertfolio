import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Cinzel_Decorative, Crimson_Text, Share_Tech_Mono } from 'next/font/google';
import '../styles/tailwind.css';

const cinzelDecorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel',
  display: 'swap',
});

const crimsonText = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-crimson',
  display: 'swap',
});

const shareTechMono = Share_Tech_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Aditya Vinod Rasal — Full Stack Sorcerer & Creative Technologist',
  description: 'Portfolio of Aditya Vinod Rasal — CS student, Full Stack developer, 3D artist, and creative technologist based in Pune. 14+ immersive projects.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cinzelDecorative.variable} ${crimsonText.variable} ${shareTechMono.variable} dark`}>
      <body className={crimsonText.className}>
        {children}
</body>
    </html>
  );
}