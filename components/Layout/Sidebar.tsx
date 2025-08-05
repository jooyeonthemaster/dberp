'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { hasPermission } from '@/utils/permissions';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard,
  Database,
  TrendingUp,
  Users,
  Calendar,
  Bell,
  Settings,
  UserPlus,
  BarChart3,
  FileText,
  Target,
  Clock
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: string;
  badge?: string | number;
}

const navigationItems: NavItem[] = [
  {
    name: '대시보드',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: '고객 DB',
    href: '/customers',
    icon: Database,
  },
  {
    name: '매출 관리',
    href: '/sales',
    icon: TrendingUp,
  },
  {
    name: '계약 관리',
    href: '/contracts',
    icon: FileText,
  },
  {
    name: '통계 분석',
    href: '/analytics',
    icon: BarChart3,
  },
  {
    name: '일정 관리',
    href: '/schedule',
    icon: Calendar,
  },
  {
    name: '알림 센터',
    href: '/notifications',
    icon: Bell,
  },
];

const managementItems: NavItem[] = [
  {
    name: '팀 관리',
    href: '/teams',
    icon: Users,
    permission: 'manage_teams',
  },
  {
    name: '사용자 관리',
    href: '/users',
    icon: UserPlus,
    permission: 'manage_users',
  },
  {
    name: '목표 관리',
    href: '/targets',
    icon: Target,
    permission: 'view_all_stats',
  },
  {
    name: '시스템 설정',
    href: '/settings',
    icon: Settings,
    permission: 'system_settings',
  },
];

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  const canAccess = (permission?: string) => {
    if (!permission || !user) return true;
    return hasPermission(user.role, permission);
  };

  const renderNavItem = (item: NavItem) => {
    if (!canAccess(item.permission)) return null;

    const Icon = item.icon;
    const active = isActive(item.href);

    return (
      <Link
        key={item.name}
        href={item.href}
        onClick={onClose}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
          active 
            ? 'bg-blue-100 text-blue-900' 
            : 'text-gray-700 hover:bg-gray-100'
        )}
      >
        <Icon className="h-5 w-5 flex-shrink-0" />
        <span>{item.name}</span>
        {item.badge && (
          <span className="ml-auto bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <>
      {/* 모바일 오버레이 */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* 사이드바 */}
      <aside 
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* 헤더 */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ERP</span>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">자동차 ERP</h2>
                <p className="text-xs text-gray-500">리스/렌탈 관리 시스템</p>
              </div>
            </div>
          </div>

          {/* 사용자 정보 */}
          {user && (
            <div className="p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-medium text-sm">
                    {user.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-sm text-gray-500 truncate">{user.teamName || '미지정'}</p>
                </div>
              </div>
            </div>
          )}

          {/* 네비게이션 */}
          <div className="flex-1 p-4 overflow-y-auto">
            <nav className="space-y-1">
              {/* 주요 메뉴 */}
              <div className="space-y-1">
                {navigationItems.map(renderNavItem)}
              </div>

              {/* 구분선 */}
              <div className="py-2">
                <div className="border-t border-gray-200" />
              </div>

              {/* 관리 메뉴 */}
              <div className="space-y-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
                  관리
                </p>
                {managementItems.map(renderNavItem)}
              </div>
            </nav>
          </div>

          {/* 푸터 */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-4 w-4" />
              <span>v1.0.0 • 2025년 1월</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}