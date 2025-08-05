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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Target, 
  Plus, 
  Edit, 
  Trash2, 
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  DollarSign,
  Award,
  BarChart3,
  PieChart,
  CheckCircle,
  Clock,
  AlertTriangle,
  Star,
  Zap
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';
import { format, addMonths, startOfMonth, endOfMonth } from 'date-fns';
import { ko } from 'date-fns/locale';

// 모의 목표 데이터
const mockTargets = [
  {
    id: 'TARGET-001',
    title: '2024년 Q1 전체 매출 목표',
    description: '1분기 전체 팀 매출 목표 달성',
    type: 'SALES',
    period: 'QUARTERLY',
    targetValue: 2400000000,
    currentValue: 1960000000,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-03-31'),
    assignedTo: 'ALL',
    assignedName: '전체',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    createdAt: new Date('2023-12-15'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: 'TARGET-002',
    title: '영업 1팀 월간 매출 목표',
    description: '영업 1팀 3월 매출 목표',
    type: 'SALES',
    period: 'MONTHLY',
    targetValue: 300000000,
    currentValue: 245000000,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-31'),
    assignedTo: 'TEAM-001',
    assignedName: '영업 1팀',
    status: 'IN_PROGRESS',
    priority: 'MEDIUM',
    createdAt: new Date('2024-02-25'),
    updatedAt: new Date('2024-03-15'),
  },
  {
    id: 'TARGET-003',
    title: '신규 고객 확보 목표',
    description: '분기별 신규 고객 100명 확보',
    type: 'CUSTOMERS',
    period: 'QUARTERLY',
    targetValue: 100,
    currentValue: 87,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-03-31'),
    assignedTo: 'ALL',
    assignedName: '전체',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    createdAt: new Date('2023-12-20'),
    updatedAt: new Date('2024-03-10'),
  },
  {
    id: 'TARGET-004',
    title: '계약 체결 목표',
    description: '월간 계약 체결 50건',
    type: 'CONTRACTS',
    period: 'MONTHLY',
    targetValue: 50,
    currentValue: 42,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-31'),
    assignedTo: 'ALL',
    assignedName: '전체',
    status: 'IN_PROGRESS',
    priority: 'MEDIUM',
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-03-20'),
  },
  {
    id: 'TARGET-005',
    title: '박영업 개인 목표',
    description: '월간 개인 매출 8천만원',
    type: 'SALES',
    period: 'MONTHLY',
    targetValue: 80000000,
    currentValue: 85000000,
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-31'),
    assignedTo: 'USER-001',
    assignedName: '박영업',
    status: 'COMPLETED',
    priority: 'LOW',
    createdAt: new Date('2024-02-28'),
    updatedAt: new Date('2024-03-25'),
  },
];

const TARGET_TYPES = {
  SALES: { label: '매출', icon: DollarSign, color: 'bg-green-100 text-green-800' },
  CUSTOMERS: { label: '고객', icon: Users, color: 'bg-blue-100 text-blue-800' },
  CONTRACTS: { label: '계약', icon: Award, color: 'bg-purple-100 text-purple-800' },
};

const TARGET_PERIODS = {
  WEEKLY: { label: '주간', color: 'bg-gray-100 text-gray-800' },
  MONTHLY: { label: '월간', color: 'bg-blue-100 text-blue-800' },
  QUARTERLY: { label: '분기', color: 'bg-purple-100 text-purple-800' },
  YEARLY: { label: '연간', color: 'bg-green-100 text-green-800' },
};

const TARGET_STATUSES = {
  NOT_STARTED: { label: '시작 전', icon: Clock, color: 'bg-gray-100 text-gray-800' },
  IN_PROGRESS: { label: '진행중', icon: Target, color: 'bg-blue-100 text-blue-800' },
  COMPLETED: { label: '완료', icon: CheckCircle, color: 'bg-green-100 text-green-800' },
  OVERDUE: { label: '지연', icon: AlertTriangle, color: 'bg-red-100 text-red-800' },
};

const PRIORITY_LEVELS = {
  LOW: { label: '낮음', color: 'bg-gray-100 text-gray-800' },
  MEDIUM: { label: '보통', color: 'bg-yellow-100 text-yellow-800' },
  HIGH: { label: '높음', color: 'bg-red-100 text-red-800' },
};

export default function TargetsPage() {
  const { user } = useAuth();
  const [targets, setTargets] = useState(mockTargets);
  const [selectedTarget, setSelectedTarget] = useState<typeof mockTargets[0] | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [filterType, setFilterType] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');

  // 필터링된 목표 목록
  const filteredTargets = targets.filter(target => {
    const matchesType = filterType === 'ALL' || target.type === filterType;
    const matchesStatus = filterStatus === 'ALL' || target.status === filterStatus;
    return matchesType && matchesStatus;
  });

  const formatValue = (value: number, type: string) => {
    if (type === 'SALES') {
      return new Intl.NumberFormat('ko-KR', {
        style: 'currency',
        currency: 'KRW',
        minimumFractionDigits: 0,
      }).format(value);
    }
    return `${value.toLocaleString()}${type === 'CUSTOMERS' ? '명' : '건'}`;
  };

  const getAchievementRate = (current: number, target: number) => {
    return Math.round((current / target) * 100);
  };

  const getProgressColor = (rate: number) => {
    if (rate >= 100) return 'bg-green-600';
    if (rate >= 80) return 'bg-blue-600';
    if (rate >= 60) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  // 목표 통계
  const targetStats = {
    total: targets.length,
    inProgress: targets.filter(t => t.status === 'IN_PROGRESS').length,
    completed: targets.filter(t => t.status === 'COMPLETED').length,
    overdue: targets.filter(t => t.status === 'OVERDUE').length,
    averageAchievement: Math.round(
      targets.reduce((sum, t) => sum + getAchievementRate(t.currentValue, t.targetValue), 0) / targets.length
    ),
  };

  // 차트 데이터
  const achievementData = targets.map(target => ({
    name: target.title.length > 20 ? target.title.substring(0, 20) + '...' : target.title,
    achievement: getAchievementRate(target.currentValue, target.targetValue),
    target: 100,
  }));

  const typeDistribution = Object.keys(TARGET_TYPES).map(type => ({
    name: TARGET_TYPES[type as keyof typeof TARGET_TYPES].label,
    value: targets.filter(t => t.type === type).length,
    color: TARGET_TYPES[type as keyof typeof TARGET_TYPES].color,
  }));

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">목표 관리</h1>
          <p className="text-gray-600 mt-1">팀과 개인의 목표를 설정하고 진행 상황을 관리합니다</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              새 목표 생성
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 목표 생성</DialogTitle>
              <DialogDescription>
                새로운 목표를 설정합니다
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetTitle">목표 제목</Label>
                  <Input id="targetTitle" placeholder="목표 제목을 입력하세요" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetType">목표 유형</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="유형 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SALES">매출</SelectItem>
                      <SelectItem value="CUSTOMERS">고객</SelectItem>
                      <SelectItem value="CONTRACTS">계약</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetDescription">목표 설명</Label>
                <Input id="targetDescription" placeholder="목표에 대한 설명을 입력하세요" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="targetValue">목표값</Label>
                  <Input id="targetValue" type="number" placeholder="목표값 입력" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetPeriod">목표 기간</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="기간 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="WEEKLY">주간</SelectItem>
                      <SelectItem value="MONTHLY">월간</SelectItem>
                      <SelectItem value="QUARTERLY">분기</SelectItem>
                      <SelectItem value="YEARLY">연간</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetPriority">우선순위</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="우선순위 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LOW">낮음</SelectItem>
                      <SelectItem value="MEDIUM">보통</SelectItem>
                      <SelectItem value="HIGH">높음</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  취소
                </Button>
                <Button onClick={() => setIsCreateDialogOpen(false)}>
                  생성
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">전체 목표</p>
                <p className="text-2xl font-bold">{targetStats.total}개</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">진행중</p>
                <p className="text-2xl font-bold text-blue-600">{targetStats.inProgress}개</p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">완료</p>
                <p className="text-2xl font-bold text-green-600">{targetStats.completed}개</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">평균 달성률</p>
                <p className="text-2xl font-bold text-purple-600">{targetStats.averageAchievement}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 필터 */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="sm:w-48">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">전체 유형</SelectItem>
                  <SelectItem value="SALES">매출</SelectItem>
                  <SelectItem value="CUSTOMERS">고객</SelectItem>
                  <SelectItem value="CONTRACTS">계약</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:w-48">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">전체 상태</SelectItem>
                  <SelectItem value="NOT_STARTED">시작 전</SelectItem>
                  <SelectItem value="IN_PROGRESS">진행중</SelectItem>
                  <SelectItem value="COMPLETED">완료</SelectItem>
                  <SelectItem value="OVERDUE">지연</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="list" className="space-y-6">
        <TabsList>
          <TabsTrigger value="list">목표 목록</TabsTrigger>
          <TabsTrigger value="analytics">분석</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          {/* 목표 목록 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTargets.map((target) => {
              const achievementRate = getAchievementRate(target.currentValue, target.targetValue);
              const TypeIcon = TARGET_TYPES[target.type as keyof typeof TARGET_TYPES].icon;
              const StatusIcon = TARGET_STATUSES[target.status as keyof typeof TARGET_STATUSES].icon;

              return (
                <Card key={target.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <TypeIcon className="h-5 w-5" />
                        <CardTitle className="text-lg">{target.title}</CardTitle>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={PRIORITY_LEVELS[target.priority as keyof typeof PRIORITY_LEVELS].color}>
                          {PRIORITY_LEVELS[target.priority as keyof typeof PRIORITY_LEVELS].label}
                        </Badge>
                        <Badge className={TARGET_STATUSES[target.status as keyof typeof TARGET_STATUSES].color}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {TARGET_STATUSES[target.status as keyof typeof TARGET_STATUSES].label}
                        </Badge>
                      </div>
                    </div>
                    <CardDescription>{target.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* 진행률 */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">달성률</span>
                        <span className="font-semibold text-lg">
                          {achievementRate}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full transition-all duration-300 ${getProgressColor(achievementRate)}`}
                          style={{ width: `${Math.min(achievementRate, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>현재: {formatValue(target.currentValue, target.type)}</span>
                        <span>목표: {formatValue(target.targetValue, target.type)}</span>
                      </div>
                    </div>

                    {/* 메타 정보 */}
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t text-sm">
                      <div>
                        <p className="text-gray-600">담당</p>
                        <p className="font-medium">{target.assignedName}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">기간</p>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{format(target.startDate, 'MM/dd', { locale: ko })} - {format(target.endDate, 'MM/dd', { locale: ko })}</span>
                        </div>
                      </div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setSelectedTarget(target)}
                      >
                        상세보기
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* 분석 차트 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  목표별 달성률
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={achievementData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="name" 
                        angle={-45}
                        textAnchor="end"
                        height={100}
                        fontSize={12}
                      />
                      <YAxis tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value: number) => [`${value}%`, '달성률']}
                      />
                      <Bar dataKey="achievement" fill="#3b82f6" />
                      <Bar dataKey="target" fill="#e5e7eb" fillOpacity={0.3} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  목표 유형별 분포
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={typeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name} (${value}개)`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {typeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(${index * 120}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 성과 요약 */}
          <Card>
            <CardHeader>
              <CardTitle>성과 요약</CardTitle>
              <CardDescription>
                현재 설정된 목표들의 전체적인 성과를 확인할 수 있습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-green-600">{targetStats.completed}개</p>
                  <p className="text-sm text-gray-600">완료된 목표</p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Target className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-blue-600">{targetStats.inProgress}개</p>
                  <p className="text-sm text-gray-600">진행중인 목표</p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <Star className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <p className="text-2xl font-bold text-purple-600">{targetStats.averageAchievement}%</p>
                  <p className="text-sm text-gray-600">평균 달성률</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* 목표 상세 다이얼로그 */}
      {selectedTarget && (
        <Dialog open={!!selectedTarget} onOpenChange={() => setSelectedTarget(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                {selectedTarget.title}
              </DialogTitle>
              <DialogDescription>
                목표 ID: {selectedTarget.id}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* 기본 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">기본 정보</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-500">설명</Label>
                    <p>{selectedTarget.description}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">담당</Label>
                    <p className="font-medium">{selectedTarget.assignedName}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">유형</Label>
                    <Badge className={TARGET_TYPES[selectedTarget.type as keyof typeof TARGET_TYPES].color}>
                      {TARGET_TYPES[selectedTarget.type as keyof typeof TARGET_TYPES].label}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">기간</Label>
                    <Badge className={TARGET_PERIODS[selectedTarget.period as keyof typeof TARGET_PERIODS].color}>
                      {TARGET_PERIODS[selectedTarget.period as keyof typeof TARGET_PERIODS].label}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* 진행 상황 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">진행 상황</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-4xl font-bold text-blue-600 mb-2">
                        {getAchievementRate(selectedTarget.currentValue, selectedTarget.targetValue)}%
                      </p>
                      <p className="text-gray-600">달성률</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div 
                        className={`h-4 rounded-full transition-all duration-300 ${
                          getProgressColor(getAchievementRate(selectedTarget.currentValue, selectedTarget.targetValue))
                        }`}
                        style={{ 
                          width: `${Math.min(getAchievementRate(selectedTarget.currentValue, selectedTarget.targetValue), 100)}%` 
                        }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold">
                          {formatValue(selectedTarget.currentValue, selectedTarget.type)}
                        </p>
                        <p className="text-sm text-gray-600">현재 달성</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">
                          {formatValue(selectedTarget.targetValue, selectedTarget.type)}
                        </p>
                        <p className="text-sm text-gray-600">목표</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 일정 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    일정 정보
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-500">시작일</Label>
                    <p className="font-medium">
                      {format(selectedTarget.startDate, 'yyyy년 MM월 dd일', { locale: ko })}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">종료일</Label>
                    <p className="font-medium">
                      {format(selectedTarget.endDate, 'yyyy년 MM월 dd일', { locale: ko })}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">생성일</Label>
                    <p>{format(selectedTarget.createdAt, 'yyyy년 MM월 dd일', { locale: ko })}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">수정일</Label>
                    <p>{format(selectedTarget.updatedAt, 'yyyy년 MM월 dd일', { locale: ko })}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}