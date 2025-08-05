'use client';

import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, Users } from 'lucide-react';
import Link from 'next/link';

// 테스트 사용자 데이터
const testUsers = [
  {
    email: 'ceo@test.com',
    password: 'test123!',
    name: 'CEO 관리자',
    role: 'CEO' as UserRole,
    teamId: '',
    teamName: '경영진',
    description: '시스템 전체 관리 권한',
  },
  {
    email: 'leader@test.com',
    password: 'test123!',
    name: '영업팀장',
    role: 'TEAM_LEADER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
    description: '팀 관리 및 DB 분배 권한',
  },
  {
    email: 'member@test.com',
    password: 'test123!',
    name: '영업사원',
    role: 'TEAM_MEMBER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
    description: '개인 DB 작업 권한',
  },
];

type UserStatus = 'pending' | 'creating' | 'success' | 'error' | 'exists';

export default function SetupPage() {
  const [userStatuses, setUserStatuses] = useState<Record<string, UserStatus>>(
    Object.fromEntries(testUsers.map(user => [user.email, 'pending']))
  );
  const [isCreating, setIsCreating] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);

  const updateUserStatus = (email: string, status: UserStatus) => {
    setUserStatuses(prev => ({ ...prev, [email]: status }));
  };

  const addMessage = (message: string) => {
    setMessages(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const createSingleUser = async (userData: typeof testUsers[0]) => {
    updateUserStatus(userData.email, 'creating');
    
    try {
      // Firebase Auth 초기화 확인
      if (!auth) {
        throw new Error('Firebase Auth가 초기화되지 않았습니다.');
      }

      // Firestore 초기화 확인
      if (!db) {
        throw new Error('Firestore가 초기화되지 않았습니다.');
      }

      // Firebase Auth에 사용자 생성
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const firebaseUser = userCredential.user;
      
      // Firestore에 사용자 프로필 저장
      const userDoc = {
        name: userData.name,
        email: userData.email,
        role: userData.role,
        teamId: userData.teamId,
        teamName: userData.teamName,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      
      await setDoc(doc(db, 'users', firebaseUser.uid), userDoc);
      
      updateUserStatus(userData.email, 'success');
      addMessage(`✅ ${userData.name} (${userData.email}) 계정 생성 완료`);
      
    } catch (error: unknown) {
      const firebaseError = error as { code?: string; message?: string };
      if (firebaseError.code === 'auth/email-already-in-use') {
        updateUserStatus(userData.email, 'exists');
        addMessage(`ℹ️ ${userData.email} 계정이 이미 존재합니다.`);
      } else {
        updateUserStatus(userData.email, 'error');
        addMessage(`❌ ${userData.email} 계정 생성 실패: ${firebaseError.message || 'Unknown error'}`);
      }
    }
  };

  const createAllUsers = async () => {
    setIsCreating(true);
    setMessages([]);
    addMessage('테스트 사용자 계정 생성을 시작합니다...');
    
    for (const userData of testUsers) {
      await createSingleUser(userData);
      // 각 계정 생성 간격 조정
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    setIsCreating(false);
    addMessage('모든 테스트 계정 생성 작업이 완료되었습니다!');
  };

  const getStatusIcon = (status: UserStatus) => {
    switch (status) {
      case 'creating':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'exists':
        return <CheckCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />;
    }
  };

  const getStatusBadge = (status: UserStatus) => {
    switch (status) {
      case 'creating':
        return <Badge variant="secondary">생성 중...</Badge>;
      case 'success':
        return <Badge variant="default" className="bg-green-500">생성 완료</Badge>;
      case 'error':
        return <Badge variant="destructive">생성 실패</Badge>;
      case 'exists':
        return <Badge variant="secondary" className="bg-yellow-500">이미 존재</Badge>;
      default:
        return <Badge variant="outline">대기 중</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🚀 시스템 초기 설정
          </h1>
          <p className="text-lg text-gray-600">
            개발용 테스트 계정을 생성하여 시스템을 바로 사용해보세요
          </p>
        </div>

        {/* 사용자 계정 생성 섹션 */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              테스트 사용자 계정 생성
            </CardTitle>
            <CardDescription>
              각 역할별 테스트 계정을 생성하여 권한 및 기능을 테스트할 수 있습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 mb-6">
              {testUsers.map((user, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg bg-white"
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(userStatuses[user.email])}
                    <div>
                      <h3 className="font-medium">{user.name}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500">{user.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{user.role}</Badge>
                    {getStatusBadge(userStatuses[user.email])}
                  </div>
                </div>
              ))}
            </div>

            <Button 
              onClick={createAllUsers} 
              disabled={isCreating}
              className="w-full"
              size="lg"
            >
              {isCreating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  테스트 계정 생성 중...
                </>
              ) : (
                '모든 테스트 계정 생성'
              )}
            </Button>
          </CardContent>
        </Card>

        {/* 생성 로그 */}
        {messages.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>생성 로그</CardTitle>
              <CardDescription>계정 생성 과정의 실시간 로그입니다</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
                {messages.map((message, index) => (
                  <div key={index} className="mb-1">
                    {message}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 다음 단계 안내 */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>다음 단계</CardTitle>
            <CardDescription>계정 생성 후 다음 작업을 진행하세요</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Alert>
                <AlertDescription>
                  1. 테스트 계정 생성이 완료되면 <strong>로그인 페이지</strong>로 이동하여 각 역할로 로그인해보세요.
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertDescription>
                  2. CEO 계정으로 로그인하여 <strong>팀 및 사용자 관리</strong> 기능을 확인하세요.
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertDescription>
                  3. 각 역할별로 <strong>권한 및 접근 가능한 메뉴</strong>가 다른지 확인하세요.
                </AlertDescription>
              </Alert>
            </div>
            
            <div className="flex gap-4 mt-6">
              <Button asChild>
                <Link href="/login">로그인 페이지로 이동</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">홈으로 돌아가기</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}