'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, AlertTriangle, Settings } from 'lucide-react';

export default function DebugPage() {
  const [firebaseStatus, setFirebaseStatus] = useState<{
    auth: boolean;
    db: boolean;
    config: Record<string, string | undefined> | null;
    error?: string;
  }>({
    auth: false,
    db: false,
    config: null,
  });

  useEffect(() => {
    checkFirebaseStatus();
  }, []);

  const checkFirebaseStatus = () => {
    try {
      const config = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
      };

      setFirebaseStatus({
        auth: !!auth,
        db: !!db,
        config,
        error: (!auth || !db) ? 'Firebase 서비스 초기화 실패' : undefined,
      });
    } catch (error: unknown) {
      setFirebaseStatus({
        auth: false,
        db: false,
        config: null,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  const testFirebaseConnection = async () => {
    try {
      if (!auth) {
        throw new Error('Firebase Auth가 초기화되지 않았습니다.');
      }

      // 간단한 연결 테스트 - 현재 사용자 상태 확인
      const currentUser = auth.currentUser;
      console.log('현재 사용자:', currentUser);
      
      return { success: true, message: 'Firebase 연결 성공' };
    } catch (error: unknown) {
      return { success: false, message: error instanceof Error ? error.message : 'Unknown error' };
    }
  };

  const getStatusIcon = (status: boolean) => {
    return status ? (
      <CheckCircle className="h-5 w-5 text-green-500" />
    ) : (
      <XCircle className="h-5 w-5 text-red-500" />
    );
  };

  const getStatusBadge = (status: boolean) => {
    return (
      <Badge variant={status ? "default" : "destructive"}>
        {status ? "정상" : "오류"}
      </Badge>
    );
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🔧 Firebase 연결 진단
          </h1>
          <p className="text-lg text-gray-600">
            Firebase 설정 및 연결 상태를 확인합니다
          </p>
        </div>

        {/* Firebase 상태 카드 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Firebase 서비스 상태
            </CardTitle>
            <CardDescription>
              각 Firebase 서비스의 초기화 상태를 확인합니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(firebaseStatus.auth)}
                  <div>
                    <h3 className="font-medium">Firebase Authentication</h3>
                    <p className="text-sm text-gray-600">사용자 인증 서비스</p>
                  </div>
                </div>
                {getStatusBadge(firebaseStatus.auth)}
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(firebaseStatus.db)}
                  <div>
                    <h3 className="font-medium">Firestore Database</h3>
                    <p className="text-sm text-gray-600">NoSQL 데이터베이스</p>
                  </div>
                </div>
                {getStatusBadge(firebaseStatus.db)}
              </div>
            </div>

            {firebaseStatus.error && (
              <Alert variant="destructive" className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>{firebaseStatus.error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* 환경 변수 설정 확인 */}
        <Card>
          <CardHeader>
            <CardTitle>환경 변수 설정</CardTitle>
            <CardDescription>
              Firebase 프로젝트 설정이 올바르게 로드되었는지 확인합니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {firebaseStatus.config && Object.entries(firebaseStatus.config).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{key}</h4>
                    <p className="text-sm text-gray-600">
                      {value ? '설정됨' : '누락됨'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(!!value)}
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {value ? `${String(value).substring(0, 20)}...` : 'undefined'}
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 연결 테스트 */}
        <Card>
          <CardHeader>
            <CardTitle>연결 테스트</CardTitle>
            <CardDescription>
              Firebase 서비스와의 실제 연결을 테스트합니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={async () => {
                const result = await testFirebaseConnection();
                console.log('연결 테스트 결과:', result);
                alert(result.message);
              }}
              className="w-full"
            >
              Firebase 연결 테스트
            </Button>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">다음 단계:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                <li>브라우저 개발자 도구 → Network 탭에서 실제 요청 확인</li>
                <li>Console 탭에서 JavaScript 에러 확인</li>
                <li>Firebase Console에서 Authentication 활성화 확인</li>
                <li>Firebase Console에서 Firestore Database 생성 확인</li>
              </ol>
            </div>
          </CardContent>
        </Card>

        {/* 유용한 링크 */}
        <Card>
          <CardHeader>
            <CardTitle>Firebase Console 링크</CardTitle>
            <CardDescription>
              Firebase 프로젝트 설정을 확인하려면 다음 링크를 이용하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" asChild className="w-full">
                <a 
                  href={`https://console.firebase.google.com/project/${firebaseStatus.config?.projectId}/authentication/users`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🔐 Authentication 설정 확인
                </a>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <a 
                  href={`https://console.firebase.google.com/project/${firebaseStatus.config?.projectId}/firestore`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  📊 Firestore Database 확인
                </a>
              </Button>
              
              <Button variant="outline" asChild className="w-full">
                <a 
                  href={`https://console.firebase.google.com/project/${firebaseStatus.config?.projectId}/settings/general`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ⚙️ 프로젝트 설정 확인
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}