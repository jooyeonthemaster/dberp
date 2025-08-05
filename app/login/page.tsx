'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useMockAuth } from '@/hooks/useMockAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Loader2, LogIn, TestTube } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMockMode, setIsMockMode] = useState(false);
  
  const { login } = useAuth();
  const { login: mockLogin } = useMockAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Mock 모드와 실제 Firebase 모드 분기
    const result = isMockMode 
      ? await mockLogin(email, password)
      : await login(email, password);
    
    if (result.success) {
      router.push('/dashboard');
    } else {
      setError(result.error || '로그인에 실패했습니다.');
    }
    
    setIsLoading(false);
  };

  // 테스트 사용자 계정 정보
  const testAccounts = [
    { role: 'CEO', email: 'ceo@test.com', password: 'test123!', name: 'CEO 관리자' },
    { role: '팀장', email: 'leader@test.com', password: 'test123!', name: '영업팀장' },
    { role: '팀원', email: 'member@test.com', password: 'test123!', name: '영업사원' },
  ];

  const handleTestLogin = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            자동차 리스/렌탈 ERP
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            시스템에 로그인하여 업무를 시작하세요
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LogIn className="h-5 w-5" />
              로그인
            </CardTitle>
            <CardDescription>
              이메일과 비밀번호를 입력해주세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock 모드 토글 */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-4">
              <div className="flex items-center gap-2">
                <TestTube className="h-4 w-4 text-blue-600" />
                <Label htmlFor="mock-mode" className="text-sm font-medium">
                  테스트 모드
                </Label>
                {isMockMode && (
                  <Badge variant="secondary" className="text-xs">
                    Firebase 없이 체험
                  </Badge>
                )}
              </div>
              <Switch
                id="mock-mode"
                checked={isMockMode}
                onCheckedChange={setIsMockMode}
              />
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일을 입력하세요"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    로그인 중...
                  </>
                ) : (
                  '로그인'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 테스트 계정 정보 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">🧪 테스트 계정</CardTitle>
            <CardDescription>
              개발용 테스트 계정으로 각 역할을 체험해보세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {testAccounts.map((account, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium">{account.name}</p>
                    <p className="text-sm text-gray-600">{account.email}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleTestLogin(account.email, account.password)}
                  >
                    자동입력
                  </Button>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">
              * 모든 테스트 계정의 비밀번호는 &quot;test123!&quot; 입니다
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}