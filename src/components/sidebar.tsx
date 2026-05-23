'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '../app/store/authStore';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  ClipboardList, 
  CheckCircle, 
  FileText, 
  LogOut 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await api.post('/logout');
    logout();
    window.location.href = '/login';
  };

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'ppk', 'pejabat_pengadaan', 'vendor'] },
    { name: 'Katalog Produk', href: '/products', icon: Package, roles: ['admin', 'ppk', 'pejabat_pengadaan', 'vendor'] },
    { name: 'Keranjang', href: '/cart', icon: ShoppingCart, roles: ['ppk', 'pejabat_pengadaan'] },
    { name: 'Pesanan Saya', href: '/orders', icon: ClipboardList, roles: ['admin', 'ppk', 'pejabat_pengadaan', 'vendor'] },
    { name: 'Persetujuan', href: '/approvals', icon: CheckCircle, roles: ['admin', 'ppk'] },
    { name: 'Laporan', href: '/reports', icon: FileText, roles: ['admin', 'ppk'] },
    { name: 'Kelola Produk', href: '/products/manage', icon: Package, roles: ['admin', 'vendor'] },
  ];

  const filtered = navItems.filter(item => item.roles.includes(user?.role || ''));

  return (
    <div className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-4 text-xl font-bold border-b border-gray-700">SIMADA e-Purchasing</div>
      <nav className="flex-1 p-4 space-y-2">
        {filtered.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button variant={isActive ? 'secondary' : 'ghost'} className="w-full justify-start text-white hover:bg-gray-800">
                <item.icon className="mr-2 h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <Button onClick={handleLogout} variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;