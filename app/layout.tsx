import type { Metadata } from 'next';
import './globals.css';
import { AppNav } from '@/components/app-nav';
import { PwaRegister } from '@/components/pwa-register';

export const metadata: Metadata = {
  title: 'Campus Cafe',
  description: 'Pickup ordering for campus cafe',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <PwaRegister />
        <div className="mx-auto max-w-6xl px-4 pb-10">
          <AppNav />
          <main className="mt-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
