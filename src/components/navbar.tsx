'use client';
import { useAuthStore } from '../app/store/authStore';

const Navbar = () => {
  const { user } = useAuthStore();
  return (
    <div className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Selamat datang, {user?.name}</h1>
      <div className="text-sm text-gray-600">{user?.role.toUpperCase()}</div>
    </div>
  );
};

export default Navbar;