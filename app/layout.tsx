import type { Metadata, Viewport } from 'next';
import { Baloo_2, Nunito } from 'next/font/google';
import ProtectionGuard from '@/components/ProtectionGuard';
import './globals.css';

const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-baloo-2',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mengarahkan ke Website Pemilihan OSIS 2026/2027',
  description:
    'Kamu akan diarahkan ke website pemilihan Ketua dan Wakil Ketua OSIS SMK Bhakti Praja Margasari 2026/2027.',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Mengarahkan ke Website Pemilihan OSIS 2026/2027',
    description:
      'Kamu akan diarahkan ke website pemilihan Ketua dan Wakil Ketua OSIS SMK Bhakti Praja Margasari 2026/2027.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mengarahkan ke Website Pemilihan OSIS 2026/2027',
    description:
      'Kamu akan diarahkan ke website pemilihan Ketua dan Wakil Ketua OSIS SMK Bhakti Praja Margasari 2026/2027.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${baloo2.variable} ${nunito.variable}`}>
      <body className="font-body antialiased" suppressHydrationWarning>
        <ProtectionGuard />
        {children}
      </body>
    </html>
  );
}
