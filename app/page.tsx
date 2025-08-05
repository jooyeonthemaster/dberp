'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Database, TrendingUp, Calendar, Bell, Settings, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">시스템을 로딩하고 있습니다...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return null; // 리다이렉트 중
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          자동차 리스/렌탈 DB 관리 시스템
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          효율적인 고객 관리부터 매출 분석까지, 모든 업무를 한 곳에서
        </p>
        <Badge variant="outline" className="text-lg px-4 py-2">
          v1.0.0 개발환경 설정 완료 🚀
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />
              고객 DB 관리
            </CardTitle>
            <CardDescription>
              고객 정보 등록, 분배, 상태 관리
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              CEO, 팀장, 팀원 역할별 권한에 따른 고객 DB 관리 및 분배 시스템
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              매출 관리
            </CardTitle>
            <CardDescription>
              계약 관리 및 매출 통계 분석
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              실시간 매출 현황, 팀별/개인별 순위, 목표 대비 달성률 분석
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              팀 관리
            </CardTitle>
            <CardDescription>
              조직 구조 및 권한 관리
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              팀 구성원 관리, 역할별 권한 설정, 업무 분배 시스템
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-orange-600" />
              일정 관리
            </CardTitle>
            <CardDescription>
              고객 상담 일정 및 업무 스케줄
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              고객별 상담 일정, 계약 일정, 팀 업무 일정 통합 관리
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-red-600" />
              알림 시스템
            </CardTitle>
            <CardDescription>
              실시간 업무 알림 및 공지사항
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              DB 분배 알림, 일정 알림, 팀 공지사항 등 실시간 알림 서비스
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-gray-600" />
              시스템 설정
            </CardTitle>
            <CardDescription>
              기본 설정 및 코드 관리
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              매체 코드, 차종 관리, 시스템 기본 설정 및 사용자 환경 설정
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <div className="bg-white rounded-lg p-8 shadow-sm border">
          <h2 className="text-2xl font-semibold mb-4">🔧 개발환경 설정 현황</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div>
              <h3 className="font-medium text-green-600 mb-2">✅ 완료된 설정</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Next.js 15.4.5 + TypeScript</li>
                <li>• Tailwind CSS v4</li>
                <li>• shadcn/ui 컴포넌트</li>
                <li>• Firebase SDK</li>
                <li>• Zustand 상태관리</li>
                <li>• React Hook Form + Zod</li>
                <li>• 기본 폴더 구조</li>
                <li>• 타입 정의 및 상수</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-blue-600 mb-2">🚧 다음 단계</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Firebase 프로젝트 연동</li>
                <li>• 인증 시스템 구현</li>
                <li>• 라우팅 및 네비게이션</li>
                <li>• 데이터베이스 스키마 설계</li>
                <li>• API 라우트 구현</li>
                <li>• UI/UX 디자인 적용</li>
              </ul>
            </div>
          </div>
          <div className="mt-6">
            <Button size="lg" className="mr-4" asChild>
              <Link href="/login">로그인하기</Link>
            </Button>
            <Button variant="outline" size="lg" className="mr-4" asChild>
              <Link href="/setup">🚀 초기 설정</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/login">시스템 시작</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}