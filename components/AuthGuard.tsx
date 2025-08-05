'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';
import { hasPermission } from '@/utils/permissions';
import { Loader2 } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredPermission?: string;
  allowedRoles?: UserRole[];
  redirectTo?: string;
}

export default function AuthGuard({ 
  children, 
  requiredPermission,
  allowedRoles,
  redirectTo = '/login' 
}: AuthGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // 로딩 중이면 아무것도 하지 않음
    if (loading) return;

    // 로그인되지 않은 경우
    if (!user) {
      router.push(redirectTo);
      return;
    }

    // 특정 권한이 필요한 경우
    if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
      router.push('/unauthorized');
      return;
    }

    // 허용된 역할이 지정된 경우
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.push('/unauthorized');
      return;
    }
  }, [user, loading, requiredPermission, allowedRoles, router, redirectTo]);

  // 로딩 중일 때
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">로그인 상태를 확인하고 있습니다...</p>
        </div>
      </div>
    );
  }

  // 인증되지 않은 경우
  if (!user) {
    return null;
  }

  // 권한이 없는 경우
  if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
    return null;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}