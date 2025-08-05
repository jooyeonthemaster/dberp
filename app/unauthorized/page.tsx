'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, ArrowLeft, Home } from 'lucide-react';

export default function UnauthorizedPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Shield className="mx-auto h-24 w-24 text-red-500 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900">접근 권한 없음</h1>
          <p className="mt-2 text-gray-600">
            이 페이지에 접근할 권한이 없습니다
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center text-red-600">
              권한 부족
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                현재 사용자 역할로는 요청한 페이지에 접근할 수 없습니다.
                {user && (
                  <>
                    <br />
                    <strong>현재 역할:</strong> {user.role === 'CEO' ? 'CEO / 최고관리자' : 
                                               user.role === 'TEAM_LEADER' ? '팀장' : '팀원 / 영업자'}
                  </>
                )}
              </AlertDescription>
            </Alert>

            <div className="mt-6 space-y-3">
              <Button asChild className="w-full">
                <Link href="/dashboard">
                  <Home className="h-4 w-4 mr-2" />
                  대시보드로 이동
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="javascript:history.back()">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  이전 페이지로
                </Link>
              </Button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                추가 권한이 필요한 경우 시스템 관리자에게 문의하세요.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}