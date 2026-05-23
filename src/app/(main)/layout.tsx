'use client';
import Sidebar from '@/components/sidebar';
import Navbar from '@/components/navbar';
import { useAuth } from '../hooks/useAuth';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  useAuth();
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <Navbar />
        <main className="p-6 bg-gray-100 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}