import type { Metadata } from 'next';
import '@/styles/global.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { Preloader } from '@/components/layout/Preloader';
import { ScrollRevealObserver } from '@/components/common/ScrollRevealObserver';
import { GlobalMotionManager } from '@/components/motion/GlobalMotionManager';

export const metadata: Metadata = {
  title: 'Dental Surgeons | Dr. Aamir Rafiq — Clinical & Cosmetic Dentistry',
  description:
    'Precision cosmetic dentistry, full-arch rehabilitation, implants, and gentle surgical care led by Dr. Aamir Rafiq at Dental Surgeons.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,400..500&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Preloader />
        <GlobalMotionManager />
        <ScrollRevealObserver />
        <Header />
        <main className="page-fade-in">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
