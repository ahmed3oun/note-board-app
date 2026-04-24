import { useEffect } from 'react';
import { useAuth } from './useAuth';
import { useRouter, usePathname } from 'next/navigation';

export function useAuthRedirect() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    const isPublicRoute = pathname === '/signin' || pathname === '/signup';
    const isAuthenticated = !!user;

    if (isAuthenticated && isPublicRoute) {
      router.replace('/');
    } else if (!isAuthenticated && !isPublicRoute) {
      router.replace('/signin');
    }
  }, [user, loading, pathname, router]);
}