import type { Metadata, Viewport } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeSwitcher';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'John Doe | Full Stack Developer & Cyber Security Enthusiast',
  description:
    'Modern portfolio of John Doe, a full stack developer and cyber security enthusiast focused on building fast, secure, and beautiful digital experiences.',
  keywords: ['portfolio', 'developer', 'cyber security', 'next.js', 'react', 'full stack'],
  openGraph: {
    title: 'John Doe | Full Stack Developer & Cyber Security Enthusiast',
    description:
      'Modern portfolio of John Doe, a full stack developer and cyber security enthusiast focused on building fast, secure, and beautiful digital experiences.',
    url: 'https://johndoe.dev',
    type: 'website',
    locale: 'en_US',
    images: ['/profile.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'John Doe | Full Stack Developer & Cyber Security Enthusiast',
    description:
      'Modern portfolio of John Doe, a full stack developer and cyber security enthusiast focused on building fast, secure, and beautiful digital experiences.',
    images: ['/profile.jpg'],
  },
  alternates: {
    canonical: 'https://johndoe.dev',
  },
};

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${inter.variable} font-sans bg-slate-950 text-slate-50`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
