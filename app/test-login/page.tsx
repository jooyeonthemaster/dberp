'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// 임시 테스트용 사용자 데이터
const mockUsers = [
  {
    id: 'ceo-001',
    email: 'ceo@test.com',
    password: 'test123!',
    name: 'CEO 관리자',
    role: 'CEO',
    teamId: '',
    teamName: '경영진',
  },
  {
    id: 'leader-001',
    email: 'leader@test.com',
    password: 'test123!',
    name: '영업팀장',
    role: 'TEAM_LEADER',
    teamId: 'team-001',
    teamName: '영업 1팀',
  },
  {
    id: 'member-001',
    email: 'member@test.com',
    password: 'test123!',
    name: '영업사원',
    role: 'TEAM_MEMBER',
    teamId: 'team-001',
    teamName: '영업 1팀',
  },
];

export default function TestLoginPage() {
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);
  const router = useRouter();

  const handleMockLogin = (user: typeof mockUsers[0]) => {
    // 임시로 localStorage에 사용자 정보 저장
    localStorage.setItem('mockUser', JSON.stringify(user));
    
    // 성공 메시지 표시 후 대시보드로 이동
    alert(`${user.name}으로 임시 로그인 성공!`);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🧪 테스트 로그인
          </h1>
          <p className="text-lg text-gray-600">
            Firebase 설정 전에 시스템을 미리 체험해보세요
          </p>
        </div>

        <Alert className="mb-6">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>임시 테스트 모드:</strong> Firebase 인증 없이 각 역할의 기능을 체험할 수 있습니다.
            실제 데이터는 저장되지 않습니다.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              테스트 계정 선택
            </CardTitle>
            <CardDescription>
              각 역할별로 다른 권한과 기능을 체험해보세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockUsers.map((user) => (
                <div 
                  key={user.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500">{user.teamName}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">
                      {user.role === 'CEO' ? 'CEO' : 
                       user.role === 'TEAM_LEADER' ? '팀장' : '팀원'}
                    </Badge>
                    <Button
                      onClick={() => handleMockLogin(user)}
                      size="sm"
                    >
                      <ArrowRight className="h-4 w-4 mr-1" />
                      체험하기
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">💡 각 역할별 차이점</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li><strong>CEO:</strong> 모든 데이터 접근, 사용자 관리, 시스템 설정</li>
                  <li><strong>팀장:</strong> 팀 데이터 관리, DB 분배, 팀원 실적 조회</li>
                  <li><strong>팀원:</strong> 개인 배정 DB 작업, 개인 실적 조회</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link href="/login" className="text-sm text-blue-600 hover:text-blue-500">
                실제 Firebase 로그인으로 돌아가기
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>다음 단계</CardTitle>
            <CardDescription>
              Firebase 설정을 완료하려면 다음 작업을 진행하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                  1
                </div>
                <div>
                  <h4 className="font-medium">Firebase Authentication 활성화</h4>
                  <p className="text-sm text-gray-600">Email/Password 로그인 방법 활성화</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                  2
                </div>
                <div>
                  <h4 className="font-medium">Firestore Database 생성</h4>
                  <p className="text-sm text-gray-600">테스트 모드로 데이터베이스 설정</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                  3
                </div>
                <div>
                  <h4 className="font-medium">테스트 계정 생성</h4>
                  <p className="text-sm text-gray-600">/setup 페이지에서 실제 계정 생성</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}