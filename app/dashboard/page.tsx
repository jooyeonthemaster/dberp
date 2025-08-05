'use client';

import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Database, 
  TrendingUp, 
  Calendar,
  Bell,
  Target,
  DollarSign,
  UserPlus,
  PhoneCall,
  FileText,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { USER_ROLES } from '@/constants';
import Link from 'next/link';

// 임시 데이터 (나중에 실제 API로 교체)
const dashboardData = {
  totalCustomers: 1247,
  newCustomersToday: 23,
  totalSales: 850000000,
  salesThisMonth: 125000000,
  contractsThisMonth: 34,
  pendingTasks: 8,
  upcomingSchedules: 5,
  notifications: 12,
};

const recentActivities = [
  { id: 1, type: 'new_customer', message: '신규 고객 "김철수"님이 등록되었습니다', time: '5분 전' },
  { id: 2, type: 'contract', message: 'BMW X5 계약이 체결되었습니다', time: '1시간 전' },
  { id: 3, type: 'schedule', message: '오후 2시 고객 상담 일정이 있습니다', time: '2시간 전' },
  { id: 4, type: 'notification', message: '새로운 DB가 분배되었습니다', time: '3시간 전' },
];

const quickStats = [
  {
    name: '전체 고객',
    value: dashboardData.totalCustomers.toLocaleString(),
    change: `+${dashboardData.newCustomersToday}`,
    changeLabel: '오늘 신규',
    icon: Users,
    color: 'blue',
  },
  {
    name: '총 매출',
    value: `${(dashboardData.totalSales / 100000000).toFixed(1)}억원`,
    change: `+${(dashboardData.salesThisMonth / 100000000).toFixed(1)}억`,
    changeLabel: '이번달',
    icon: DollarSign,
    color: 'green',
  },
  {
    name: '이번달 계약',
    value: dashboardData.contractsThisMonth.toString(),
    change: '+12%',
    changeLabel: '전월 대비',
    icon: FileText,
    color: 'purple',
  },
  {
    name: '알림',
    value: dashboardData.notifications.toString(),
    change: '읽지 않음',
    changeLabel: '',
    icon: Bell,
    color: 'red',
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '좋은 아침입니다';
    if (hour < 18) return '안녕하세요';
    return '수고하셨습니다';
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {getGreeting()}, {user?.name}님!
          </h1>
          <p className="text-gray-600 mt-1">
            {user?.role && USER_ROLES[user.role]} • {user?.teamName || '팀 미지정'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            {new Date().toLocaleDateString('ko-KR', { 
              month: 'long', 
              day: 'numeric',
              weekday: 'short'
            })}
          </Badge>
        </div>
      </div>

      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    {stat.change && (
                      <p className="text-sm text-gray-500 mt-1">
                        <span className="text-green-600">{stat.change}</span>
                        {stat.changeLabel && ` ${stat.changeLabel}`}
                      </p>
                    )}
                  </div>
                  <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                    <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 최근 활동 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              최근 활동
            </CardTitle>
            <CardDescription>
              시스템에서 일어난 최근 활동들을 확인하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full mt-4">
                더 보기
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 빠른 작업 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              빠른 작업
            </CardTitle>
            <CardDescription>
              자주 사용하는 기능들에 빠르게 접근하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/customers/new">
                <Button variant="outline" className="h-16 flex-col gap-2 w-full">
                  <UserPlus className="h-5 w-5" />
                  <span className="text-xs">고객 등록</span>
                </Button>
              </Link>
              <Link href="/customers">
                <Button variant="outline" className="h-16 flex-col gap-2 w-full">
                  <Database className="h-5 w-5" />
                  <span className="text-xs">고객 관리</span>
                </Button>
              </Link>
              <Link href="/contracts/new">
                <Button variant="outline" className="h-16 flex-col gap-2 w-full">
                  <FileText className="h-5 w-5" />
                  <span className="text-xs">계약 등록</span>
                </Button>
              </Link>
              <Link href="/schedule">
                <Button variant="outline" className="h-16 flex-col gap-2 w-full">
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs">일정 관리</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 오늘의 할 일 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PhoneCall className="h-5 w-5" />
              오늘의 상담 일정
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">김철수님</p>
                  <p className="text-sm text-gray-600">BMW X5 상담</p>
                </div>
                <span className="text-sm text-blue-600">14:00</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium">이영희님</p>
                  <p className="text-sm text-gray-600">계약 체결</p>
                </div>
                <span className="text-sm text-green-600">16:30</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                전체 일정 보기
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              이번달 성과
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">목표 달성률</span>
                <span className="text-lg font-bold text-green-600">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">달성: 1.7억원</span>
                <span className="text-gray-600">목표: 2억원</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              중요 알림
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                <p className="text-sm font-medium text-red-800">
                  5개의 불량 DB 수거 대기 중
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                <p className="text-sm font-medium text-yellow-800">
                  신규 DB 23건 분배 필요
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                알림 센터 <ArrowUpRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}