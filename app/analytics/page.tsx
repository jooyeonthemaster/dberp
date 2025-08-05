'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Car, 
  Target,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { ko } from 'date-fns/locale';

// 모의 분석 데이터
const monthlyData = [
  { month: '2023-07', sales: 45000000, contracts: 12, customers: 34 },
  { month: '2023-08', sales: 52000000, contracts: 15, customers: 28 },
  { month: '2023-09', sales: 38000000, contracts: 10, customers: 31 },
  { month: '2023-10', sales: 61000000, contracts: 18, customers: 42 },
  { month: '2023-11', sales: 55000000, contracts: 16, customers: 39 },
  { month: '2023-12', sales: 72000000, contracts: 22, customers: 51 },
  { month: '2024-01', sales: 68000000, contracts: 20, customers: 47 },
  { month: '2024-02', sales: 59000000, contracts: 17, customers: 35 },
  { month: '2024-03', sales: 74000000, contracts: 24, customers: 53 },
  { month: '2024-04', sales: 66000000, contracts: 19, customers: 41 },
  { month: '2024-05', sales: 81000000, contracts: 26, customers: 58 },
  { month: '2024-06', sales: 77000000, contracts: 23, customers: 49 },
];

const teamPerformance = [
  { team: '영업 1팀', sales: 245000000, contracts: 78, members: 5, target: 300000000 },
  { team: '영업 2팀', sales: 198000000, contracts: 62, members: 4, target: 240000000 },
  { team: '영업 3팀', sales: 167000000, contracts: 54, members: 4, target: 200000000 },
  { team: '영업 4팀', sales: 134000000, contracts: 43, members: 3, target: 180000000 },
];

const carModelData = [
  { model: 'BMW X5', count: 45, value: 2250000000, color: '#8884d8' },
  { model: '현대 그랜저', count: 38, value: 1520000000, color: '#82ca9d' },
  { model: '기아 K9', count: 32, value: 1920000000, color: '#ffc658' },
  { model: '벤츠 E클래스', count: 28, value: 1680000000, color: '#ff7c7c' },
  { model: '아우디 A6', count: 24, value: 1440000000, color: '#8dd1e1' },
  { model: '기타', count: 70, value: 2800000000, color: '#d084d0' },
];

const conversionFunnel = [
  { stage: '리드 생성', count: 1240, percentage: 100, color: '#8884d8' },
  { stage: '상담 진행', count: 456, percentage: 37, color: '#82ca9d' },
  { stage: '계약 검토', count: 298, percentage: 24, color: '#ffc658' },
  { stage: '계약 체결', count: 237, percentage: 19, color: '#ff7c7c' },
];

const topSales = [
  { name: '박영업', team: '영업 1팀', sales: 85000000, contracts: 27, rank: 1 },
  { name: '김실적', team: '영업 2팀', sales: 78000000, contracts: 24, rank: 2 },
  { name: '이성과', team: '영업 1팀', sales: 72000000, contracts: 23, rank: 3 },
  { name: '최영업', team: '영업 3팀', sales: 69000000, contracts: 22, rank: 4 },
  { name: '정매출', team: '영업 2팀', sales: 65000000, contracts: 20, rank: 5 },
];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedTeam, setSelectedTeam] = useState('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (number: number) => {
    return new Intl.NumberFormat('ko-KR').format(number);
  };

  const calculateGrowthRate = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // 실제로는 API 호출
    setTimeout(() => setRefreshing(false), 2000);
  };

  // 현재 월과 이전 월 데이터
  const currentMonth = monthlyData[monthlyData.length - 1];
  const previousMonth = monthlyData[monthlyData.length - 2];

  const salesGrowth = calculateGrowthRate(currentMonth.sales, previousMonth.sales);
  const contractGrowth = calculateGrowthRate(currentMonth.contracts, previousMonth.contracts);
  const customerGrowth = calculateGrowthRate(currentMonth.customers, previousMonth.customers);

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">통계 분석</h1>
          <p className="text-gray-600 mt-1">매출 및 영업 성과를 분석합니다</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">최근 3개월</SelectItem>
              <SelectItem value="6months">최근 6개월</SelectItem>
              <SelectItem value="12months">최근 12개월</SelectItem>
              <SelectItem value="custom">사용자 정의</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            새로고침
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            리포트 다운로드
          </Button>
        </div>
      </div>

      {/* KPI 요약 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">이번 달 매출</p>
                <p className="text-2xl font-bold">{formatCurrency(currentMonth.sales)}</p>
                <div className="flex items-center mt-2">
                  {salesGrowth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  )}
                  <span className={`text-sm ${salesGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(salesGrowth).toFixed(1)}%
                  </span>
                  <span className="text-sm text-gray-500 ml-1">전월 대비</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">이번 달 계약</p>
                <p className="text-2xl font-bold">{currentMonth.contracts}건</p>
                <div className="flex items-center mt-2">
                  {contractGrowth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  )}
                  <span className={`text-sm ${contractGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(contractGrowth).toFixed(1)}%
                  </span>
                  <span className="text-sm text-gray-500 ml-1">전월 대비</span>
                </div>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">신규 고객</p>
                <p className="text-2xl font-bold">{currentMonth.customers}명</p>
                <div className="flex items-center mt-2">
                  {customerGrowth >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                  )}
                  <span className={`text-sm ${customerGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(customerGrowth).toFixed(1)}%
                  </span>
                  <span className="text-sm text-gray-500 ml-1">전월 대비</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">평균 계약금액</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(currentMonth.sales / currentMonth.contracts)}
                </p>
                <p className="text-sm text-gray-500 mt-2">계약당 평균</p>
              </div>
              <Car className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 탭 메뉴 */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">전체 현황</TabsTrigger>
          <TabsTrigger value="teams">팀별 성과</TabsTrigger>
          <TabsTrigger value="products">상품 분석</TabsTrigger>
          <TabsTrigger value="funnel">전환 분석</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* 매출 트렌드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                월별 매출 트렌드
              </CardTitle>
              <CardDescription>
                최근 12개월간의 매출 추이를 확인할 수 있습니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="month" 
                      tickFormatter={(value) => format(new Date(value), 'MM월', { locale: ko })}
                    />
                    <YAxis 
                      tickFormatter={(value) => `${(value / 10000000).toFixed(0)}천만`}
                    />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), '매출']}
                      labelFormatter={(label) => format(new Date(label), 'yyyy년 MM월', { locale: ko })}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="sales" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* 계약 및 고객 트렌드 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>월별 계약 건수</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="month" 
                        tickFormatter={(value) => format(new Date(value), 'MM월', { locale: ko })}
                      />
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => [`${value}건`, '계약']}
                        labelFormatter={(label) => format(new Date(label), 'yyyy년 MM월', { locale: ko })}
                      />
                      <Bar dataKey="contracts" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>월별 신규 고객</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="month" 
                        tickFormatter={(value) => format(new Date(value), 'MM월', { locale: ko })}
                      />
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => [`${value}명`, '신규 고객']}
                        labelFormatter={(label) => format(new Date(label), 'yyyy년 MM월', { locale: ko })}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="customers" 
                        stroke="#ffc658" 
                        strokeWidth={3}
                        dot={{ fill: '#ffc658', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="teams" className="space-y-6">
          {/* 팀별 성과 */}
          <Card>
            <CardHeader>
              <CardTitle>팀별 성과 현황</CardTitle>
              <CardDescription>
                각 팀의 매출 목표 달성률과 성과를 비교합니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamPerformance.map((team, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-lg">{team.team}</h3>
                        <p className="text-sm text-gray-500">{team.members}명</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">{formatCurrency(team.sales)}</p>
                        <p className="text-sm text-gray-500">목표: {formatCurrency(team.target)}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>달성률</span>
                        <span className="font-medium">
                          {((team.sales / team.target) * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min((team.sales / team.target) * 100, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-sm text-gray-500">
                        <span>계약 {team.contracts}건</span>
                        <span>1인당 평균: {formatCurrency(team.sales / team.members)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 상위 영업자 */}
          <Card>
            <CardHeader>
              <CardTitle>상위 영업자 랭킹</CardTitle>
              <CardDescription>
                이번 달 매출 기준 상위 영업자입니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topSales.map((person, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        person.rank === 1 ? 'bg-yellow-500' :
                        person.rank === 2 ? 'bg-gray-400' :
                        person.rank === 3 ? 'bg-orange-500' : 'bg-blue-500'
                      }`}>
                        {person.rank}
                      </div>
                      <div>
                        <p className="font-medium">{person.name}</p>
                        <p className="text-sm text-gray-500">{person.team}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(person.sales)}</p>
                      <p className="text-sm text-gray-500">{person.contracts}건</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          {/* 차종별 분석 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  차종별 계약 비율
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={carModelData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ model, count }) => `${model} (${count}건)`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {carModelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [`${value}건`, '계약']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>차종별 매출 현황</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {carModelData.map((model, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{model.model}</span>
                        <div className="text-right">
                          <p className="font-semibold">{formatCurrency(model.value)}</p>
                          <p className="text-sm text-gray-500">{model.count}건</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${(model.value / Math.max(...carModelData.map(m => m.value))) * 100}%`,
                            backgroundColor: model.color
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funnel" className="space-y-6">
          {/* 전환 퍼널 */}
          <Card>
            <CardHeader>
              <CardTitle>영업 전환 퍼널</CardTitle>
              <CardDescription>
                리드부터 계약 체결까지의 전환율을 분석합니다
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {conversionFunnel.map((stage, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{stage.stage}</span>
                      <div className="text-right">
                        <span className="font-semibold">{formatNumber(stage.count)}건</span>
                        <span className="text-sm text-gray-500 ml-2">({stage.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-8 relative">
                      <div 
                        className="h-8 rounded-full transition-all duration-300 flex items-center justify-center text-white font-medium"
                        style={{ 
                          width: `${stage.percentage}%`,
                          backgroundColor: stage.color
                        }}
                      >
                        {stage.percentage}%
                      </div>
                    </div>
                    {index < conversionFunnel.length - 1 && (
                      <div className="text-center text-sm text-gray-500">
                        ↓ 전환율: {((conversionFunnel[index + 1].count / stage.count) * 100).toFixed(1)}%
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 전환율 개선 제안 */}
          <Card>
            <CardHeader>
              <CardTitle>전환율 개선 제안</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">상담 진행률 개선</h4>
                  <p className="text-sm text-blue-800">
                    현재 37%의 상담 진행률을 45%까지 향상시키면 월 약 100건의 추가 상담이 가능합니다.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">계약 체결률 강화</h4>
                  <p className="text-sm text-green-800">
                    계약 검토 단계에서 체결까지의 전환율을 80%로 높이면 월 매출 15% 증가 예상됩니다.
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">리드 품질 향상</h4>
                  <p className="text-sm text-purple-800">
                    마케팅 채널별 리드 품질을 분석하여 고품질 리드 비율을 높이는 것이 중요합니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}