import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Porsche Asunción | Centro Oficial',
  description:
    'Concesionario oficial Porsche en Asunción. Modelos nuevos, seminuevos, servicio técnico y experiencias exclusivas.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black text-white antialiased">
        <Navbar />
        <div className="flex min-h-screen flex-col pt-20">
          <div className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</div>
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
