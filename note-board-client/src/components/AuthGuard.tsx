'use client';

import { useAuthRedirect } from '@/hooks/useAuthRedirect';
import { ReactNode } from 'react';

export function AuthGuard({ children }: { children: ReactNode }) {
  useAuthRedirect();
  return <>{children}</>;
}