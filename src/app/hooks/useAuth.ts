import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { user, token } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!token || !user) {
      router.push('/login');
    }
  }, [token, user, router]);

  return { user, token };
};

export const useRequireRole = (roles: string[]) => {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user || !roles.includes(user.role)) {
      router.push('/dashboard');
    }
  }, [user, roles, router]);
};