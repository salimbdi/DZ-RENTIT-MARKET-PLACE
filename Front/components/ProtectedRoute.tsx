'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean; // true for protected routes, false for public-only routes like login/signup
}

export default function ProtectedRoute({ children, requireAuth = true }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !isAuthenticated) {
        // Redirect to login if trying to access protected route without auth
        router.push('/login');
      } else if (!requireAuth && isAuthenticated) {
        // Redirect to dashboard if trying to access public route (like login) when already logged in
        router.push('/user-dashboard');
      }
    }
  }, [isAuthenticated, isLoading, requireAuth, router]);

  // Show nothing while checking auth status
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If the user is authenticated and this is a protected route, or not authenticated and this is a public route, render children
  if ((requireAuth && isAuthenticated) || (!requireAuth && !isAuthenticated)) {
    return <>{children}</>;
  }

  // Otherwise, don't render anything (redirect effect will happen in useEffect)
  return null;
}