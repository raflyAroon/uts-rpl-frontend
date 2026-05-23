import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
// @ts-ignore
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SIMADA e-Purchasing',
  description: 'Sistem Informasi Manajemen Pengadaan Barang/Jasa Kabupaten Kebumen',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}