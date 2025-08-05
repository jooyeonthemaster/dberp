'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  User, 
  Shield, 
  Bell, 
  Database, 
  Mail, 
  Lock, 
  Palette,
  Globe,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Monitor,
  Smartphone,
  Download,
  Upload,
  Trash2,
  Key,
  Users,
  Building,
  CreditCard,
  Clock,
  Activity,
  Plus
} from 'lucide-react';

// 모의 설정 데이터
const mockSettings = {
  general: {
    companyName: '자동차 리스/렌탈 DB 관리 시스템',
    companyAddress: '서울특별시 강남구 테헤란로 123',
    companyPhone: '02-1234-5678',
    companyEmail: 'contact@company.com',
    timezone: 'Asia/Seoul',
    language: 'ko-KR',
    currency: 'KRW',
    dateFormat: 'YYYY-MM-DD',
    fiscalYearStart: '01-01',
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    contractReminders: true,
    paymentAlerts: true,
    systemUpdates: true,
    marketingEmails: false,
    weeklyReports: true,
    monthlyReports: true,
  },
  security: {
    passwordExpiry: 90,
    minPasswordLength: 8,
    requireSpecialChars: true,
    requireNumbers: true,
    maxLoginAttempts: 5,
    sessionTimeout: 30,
    twoFactorAuth: false,
    ipWhitelist: false,
    auditLog: true,
  },
  display: {
    theme: 'light',
    primaryColor: '#3b82f6',
    sidebarCollapsed: false,
    showTooltips: true,
    compactMode: false,
    animationsEnabled: true,
    tablePageSize: 25,
    dashboardRefresh: 30,
  },
  integration: {
    emailProvider: 'smtp',
    smtpHost: 'smtp.company.com',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    backupEnabled: true,
    backupFrequency: 'daily',
    backupRetention: 30,
    apiAccess: true,
    webhookUrl: '',
  },
};

const THEMES = [
  { value: 'light', label: '라이트 모드', icon: Monitor },
  { value: 'dark', label: '다크 모드', icon: Monitor },
  { value: 'auto', label: '시스템 설정', icon: Smartphone },
];

const LANGUAGES = [
  { value: 'ko-KR', label: '한국어' },
  { value: 'en-US', label: 'English' },
  { value: 'ja-JP', label: '日本語' },
  { value: 'zh-CN', label: '中文' },
];

const TIMEZONES = [
  { value: 'Asia/Seoul', label: '서울 (GMT+9)' },
  { value: 'Asia/Tokyo', label: '도쿄 (GMT+9)' },
  { value: 'America/New_York', label: '뉴욕 (GMT-5)' },
  { value: 'Europe/London', label: '런던 (GMT+0)' },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const [settings, setSettings] = useState(mockSettings);
  const [activeTab, setActiveTab] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSettingChange = (category: string, key: string, value: unknown) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value,
      },
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // 실제로는 API 호출
    setTimeout(() => {
      setIsSaving(false);
      setHasChanges(false);
      // 성공 메시지 표시
    }, 2000);
  };

  const handleReset = () => {
    if (confirm('모든 설정을 기본값으로 초기화하시겠습니까?')) {
      setSettings(mockSettings);
      setHasChanges(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">시스템 설정</h1>
          <p className="text-gray-600 mt-1">시스템의 전반적인 설정을 관리합니다</p>
        </div>
        <div className="flex gap-3">
          {hasChanges && (
            <>
              <Button variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" />
                초기화
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <>
                    <Activity className="h-4 w-4 mr-2 animate-spin" />
                    저장 중...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    저장
                  </>
                )}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* 변경사항 알림 */}
      {hasChanges && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            저장되지 않은 변경사항이 있습니다. 변경사항을 저장하거나 초기화하세요.
          </AlertDescription>
        </Alert>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">일반 설정</TabsTrigger>
          <TabsTrigger value="notifications">알림 설정</TabsTrigger>
          <TabsTrigger value="security">보안 설정</TabsTrigger>
          <TabsTrigger value="display">화면 설정</TabsTrigger>
          <TabsTrigger value="integration">연동 설정</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          {/* 회사 정보 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                회사 정보
              </CardTitle>
              <CardDescription>
                시스템에서 사용할 회사의 기본 정보를 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">회사명</Label>
                  <Input
                    id="companyName"
                    value={settings.general.companyName}
                    onChange={(e) => handleSettingChange('general', 'companyName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyPhone">대표 전화</Label>
                  <Input
                    id="companyPhone"
                    value={settings.general.companyPhone}
                    onChange={(e) => handleSettingChange('general', 'companyPhone', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyAddress">회사 주소</Label>
                <Input
                  id="companyAddress"
                  value={settings.general.companyAddress}
                  onChange={(e) => handleSettingChange('general', 'companyAddress', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyEmail">대표 이메일</Label>
                <Input
                  id="companyEmail"
                  type="email"
                  value={settings.general.companyEmail}
                  onChange={(e) => handleSettingChange('general', 'companyEmail', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* 지역 및 형식 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                지역 및 형식 설정
              </CardTitle>
              <CardDescription>
                시간대, 언어, 통화 등의 지역 설정을 관리합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">시간대</Label>
                  <Select
                    value={settings.general.timezone}
                    onValueChange={(value) => handleSettingChange('general', 'timezone', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {TIMEZONES.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">언어</Label>
                  <Select
                    value={settings.general.language}
                    onValueChange={(value) => handleSettingChange('general', 'language', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">통화</Label>
                  <Select
                    value={settings.general.currency}
                    onValueChange={(value) => handleSettingChange('general', 'currency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="KRW">원 (KRW)</SelectItem>
                      <SelectItem value="USD">달러 (USD)</SelectItem>
                      <SelectItem value="JPY">엔 (JPY)</SelectItem>
                      <SelectItem value="EUR">유로 (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateFormat">날짜 형식</Label>
                  <Select
                    value={settings.general.dateFormat}
                    onValueChange={(value) => handleSettingChange('general', 'dateFormat', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="YYYY-MM-DD">2024-01-15</SelectItem>
                      <SelectItem value="MM/DD/YYYY">01/15/2024</SelectItem>
                      <SelectItem value="DD/MM/YYYY">15/01/2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          {/* 알림 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                알림 설정
              </CardTitle>
              <CardDescription>
                각종 알림의 수신 방법과 유형을 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* 알림 방법 */}
              <div>
                <h4 className="font-semibold mb-4">알림 방법</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailNotifications">이메일 알림</Label>
                      <p className="text-sm text-gray-500">이메일로 알림을 받습니다</p>
                    </div>
                    <Switch
                      id="emailNotifications"
                      checked={settings.notifications.emailNotifications}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'emailNotifications', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="pushNotifications">푸시 알림</Label>
                      <p className="text-sm text-gray-500">브라우저 푸시 알림을 받습니다</p>
                    </div>
                    <Switch
                      id="pushNotifications"
                      checked={settings.notifications.pushNotifications}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'pushNotifications', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="smsNotifications">SMS 알림</Label>
                      <p className="text-sm text-gray-500">문자 메시지로 알림을 받습니다</p>
                    </div>
                    <Switch
                      id="smsNotifications"
                      checked={settings.notifications.smsNotifications}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'smsNotifications', checked)
                      }
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* 알림 유형 */}
              <div>
                <h4 className="font-semibold mb-4">알림 유형</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="contractReminders">계약 만료 알림</Label>
                      <p className="text-sm text-gray-500">계약 만료일이 다가오면 알림</p>
                    </div>
                    <Switch
                      id="contractReminders"
                      checked={settings.notifications.contractReminders}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'contractReminders', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="paymentAlerts">결제 알림</Label>
                      <p className="text-sm text-gray-500">결제 관련 알림을 받습니다</p>
                    </div>
                    <Switch
                      id="paymentAlerts"
                      checked={settings.notifications.paymentAlerts}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'paymentAlerts', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="systemUpdates">시스템 업데이트</Label>
                      <p className="text-sm text-gray-500">시스템 업데이트 소식을 받습니다</p>
                    </div>
                    <Switch
                      id="systemUpdates"
                      checked={settings.notifications.systemUpdates}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'systemUpdates', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="weeklyReports">주간 리포트</Label>
                      <p className="text-sm text-gray-500">주간 성과 리포트를 받습니다</p>
                    </div>
                    <Switch
                      id="weeklyReports"
                      checked={settings.notifications.weeklyReports}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'weeklyReports', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="monthlyReports">월간 리포트</Label>
                      <p className="text-sm text-gray-500">월간 성과 리포트를 받습니다</p>
                    </div>
                    <Switch
                      id="monthlyReports"
                      checked={settings.notifications.monthlyReports}
                      onCheckedChange={(checked) => 
                        handleSettingChange('notifications', 'monthlyReports', checked)
                      }
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          {/* 보안 정책 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                보안 정책
              </CardTitle>
              <CardDescription>
                시스템의 보안 정책을 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="passwordExpiry">비밀번호 만료 (일)</Label>
                  <Input
                    id="passwordExpiry"
                    type="number"
                    value={settings.security.passwordExpiry}
                    onChange={(e) => handleSettingChange('security', 'passwordExpiry', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minPasswordLength">최소 비밀번호 길이</Label>
                  <Input
                    id="minPasswordLength"
                    type="number"
                    value={settings.security.minPasswordLength}
                    onChange={(e) => handleSettingChange('security', 'minPasswordLength', parseInt(e.target.value))}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">최대 로그인 시도 횟수</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    value={settings.security.maxLoginAttempts}
                    onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">세션 타임아웃 (분)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="requireSpecialChars">특수문자 필수</Label>
                    <p className="text-sm text-gray-500">비밀번호에 특수문자 포함 필수</p>
                  </div>
                  <Switch
                    id="requireSpecialChars"
                    checked={settings.security.requireSpecialChars}
                    onCheckedChange={(checked) => 
                      handleSettingChange('security', 'requireSpecialChars', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="requireNumbers">숫자 필수</Label>
                    <p className="text-sm text-gray-500">비밀번호에 숫자 포함 필수</p>
                  </div>
                  <Switch
                    id="requireNumbers"
                    checked={settings.security.requireNumbers}
                    onCheckedChange={(checked) => 
                      handleSettingChange('security', 'requireNumbers', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="twoFactorAuth">2단계 인증</Label>
                    <p className="text-sm text-gray-500">2단계 인증을 활성화합니다</p>
                  </div>
                  <Switch
                    id="twoFactorAuth"
                    checked={settings.security.twoFactorAuth}
                    onCheckedChange={(checked) => 
                      handleSettingChange('security', 'twoFactorAuth', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auditLog">감사 로그</Label>
                    <p className="text-sm text-gray-500">사용자 활동 로그를 기록합니다</p>
                  </div>
                  <Switch
                    id="auditLog"
                    checked={settings.security.auditLog}
                    onCheckedChange={(checked) => 
                      handleSettingChange('security', 'auditLog', checked)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* API 키 관리 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5" />
                API 키 관리
              </CardTitle>
              <CardDescription>
                시스템 연동을 위한 API 키를 관리합니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert>
                  <Key className="h-4 w-4" />
                  <AlertDescription>
                    API 키는 외부 시스템과의 연동에 사용됩니다. 보안상 중요하므로 신중하게 관리하세요.
                  </AlertDescription>
                </Alert>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    새 API 키 생성
                  </Button>
                  <Button variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    키 재생성
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="display" className="space-y-6">
          {/* 테마 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                테마 설정
              </CardTitle>
              <CardDescription>
                화면의 테마와 색상을 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="theme">테마</Label>
                <Select
                  value={settings.display.theme}
                  onValueChange={(value) => handleSettingChange('display', 'theme', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {THEMES.map((theme) => (
                      <SelectItem key={theme.value} value={theme.value}>
                        <div className="flex items-center gap-2">
                          <theme.icon className="h-4 w-4" />
                          {theme.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="primaryColor">기본 색상</Label>
                <div className="flex gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={settings.display.primaryColor}
                    onChange={(e) => handleSettingChange('display', 'primaryColor', e.target.value)}
                    className="w-20 h-10"
                  />
                  <Input
                    value={settings.display.primaryColor}
                    onChange={(e) => handleSettingChange('display', 'primaryColor', e.target.value)}
                    placeholder="#3b82f6"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 인터페이스 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                인터페이스 설정
              </CardTitle>
              <CardDescription>
                사용자 인터페이스의 동작 방식을 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tablePageSize">테이블 페이지 크기</Label>
                  <Select
                    value={settings.display.tablePageSize.toString()}
                    onValueChange={(value) => handleSettingChange('display', 'tablePageSize', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10개</SelectItem>
                      <SelectItem value="25">25개</SelectItem>
                      <SelectItem value="50">50개</SelectItem>
                      <SelectItem value="100">100개</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dashboardRefresh">대시보드 새로고침 (초)</Label>
                  <Input
                    id="dashboardRefresh"
                    type="number"
                    value={settings.display.dashboardRefresh}
                    onChange={(e) => handleSettingChange('display', 'dashboardRefresh', parseInt(e.target.value))}
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="sidebarCollapsed">사이드바 접기</Label>
                    <p className="text-sm text-gray-500">기본적으로 사이드바를 접어둡니다</p>
                  </div>
                  <Switch
                    id="sidebarCollapsed"
                    checked={settings.display.sidebarCollapsed}
                    onCheckedChange={(checked) => 
                      handleSettingChange('display', 'sidebarCollapsed', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="showTooltips">툴팁 표시</Label>
                    <p className="text-sm text-gray-500">버튼 및 아이콘에 툴팁을 표시합니다</p>
                  </div>
                  <Switch
                    id="showTooltips"
                    checked={settings.display.showTooltips}
                    onCheckedChange={(checked) => 
                      handleSettingChange('display', 'showTooltips', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compactMode">컴팩트 모드</Label>
                    <p className="text-sm text-gray-500">더 조밀한 레이아웃을 사용합니다</p>
                  </div>
                  <Switch
                    id="compactMode"
                    checked={settings.display.compactMode}
                    onCheckedChange={(checked) => 
                      handleSettingChange('display', 'compactMode', checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="animationsEnabled">애니메이션</Label>
                    <p className="text-sm text-gray-500">화면 전환 애니메이션을 사용합니다</p>
                  </div>
                  <Switch
                    id="animationsEnabled"
                    checked={settings.display.animationsEnabled}
                    onCheckedChange={(checked) => 
                      handleSettingChange('display', 'animationsEnabled', checked)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          {/* 이메일 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                이메일 설정
              </CardTitle>
              <CardDescription>
                시스템에서 사용할 이메일 서버를 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtpHost">SMTP 서버</Label>
                  <Input
                    id="smtpHost"
                    value={settings.integration.smtpHost}
                    onChange={(e) => handleSettingChange('integration', 'smtpHost', e.target.value)}
                    placeholder="smtp.gmail.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPort">SMTP 포트</Label>
                  <Input
                    id="smtpPort"
                    type="number"
                    value={settings.integration.smtpPort}
                    onChange={(e) => handleSettingChange('integration', 'smtpPort', parseInt(e.target.value))}
                    placeholder="587"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="smtpUsername">사용자명</Label>
                  <Input
                    id="smtpUsername"
                    value={settings.integration.smtpUsername}
                    onChange={(e) => handleSettingChange('integration', 'smtpUsername', e.target.value)}
                    placeholder="user@company.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smtpPassword">비밀번호</Label>
                  <Input
                    id="smtpPassword"
                    type="password"
                    value={settings.integration.smtpPassword}
                    onChange={(e) => handleSettingChange('integration', 'smtpPassword', e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <Button variant="outline">
                <Mail className="h-4 w-4 mr-2" />
                연결 테스트
              </Button>
            </CardContent>
          </Card>

          {/* 백업 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                백업 설정
              </CardTitle>
              <CardDescription>
                데이터 백업 정책을 설정합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="backupEnabled">자동 백업</Label>
                  <p className="text-sm text-gray-500">정기적으로 데이터를 백업합니다</p>
                </div>
                <Switch
                  id="backupEnabled"
                  checked={settings.integration.backupEnabled}
                  onCheckedChange={(checked) => 
                    handleSettingChange('integration', 'backupEnabled', checked)
                  }
                />
              </div>
              
              {settings.integration.backupEnabled && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="backupFrequency">백업 주기</Label>
                    <Select
                      value={settings.integration.backupFrequency}
                      onValueChange={(value) => handleSettingChange('integration', 'backupFrequency', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">매시간</SelectItem>
                        <SelectItem value="daily">매일</SelectItem>
                        <SelectItem value="weekly">매주</SelectItem>
                        <SelectItem value="monthly">매월</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="backupRetention">보관 기간 (일)</Label>
                    <Input
                      id="backupRetention"
                      type="number"
                      value={settings.integration.backupRetention}
                      onChange={(e) => handleSettingChange('integration', 'backupRetention', parseInt(e.target.value))}
                    />
                  </div>
                </div>
              )}
              
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  수동 백업
                </Button>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  백업 복원
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* API 설정 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                API 설정
              </CardTitle>
              <CardDescription>
                외부 연동을 위한 API 설정을 관리합니다
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="apiAccess">API 접근 허용</Label>
                  <p className="text-sm text-gray-500">외부에서 API 접근을 허용합니다</p>
                </div>
                <Switch
                  id="apiAccess"
                  checked={settings.integration.apiAccess}
                  onCheckedChange={(checked) => 
                    handleSettingChange('integration', 'apiAccess', checked)
                  }
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="webhookUrl">웹훅 URL</Label>
                <Input
                  id="webhookUrl"
                  value={settings.integration.webhookUrl}
                  onChange={(e) => handleSettingChange('integration', 'webhookUrl', e.target.value)}
                  placeholder="https://your-domain.com/webhook"
                />
              </div>
              
              <Alert>
                <Activity className="h-4 w-4" />
                <AlertDescription>
                  API 문서는 <a href="/api/docs" className="text-blue-600 underline">여기</a>에서 확인할 수 있습니다.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}