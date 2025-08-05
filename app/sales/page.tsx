'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Contract, Sales } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';
import { hasPermission } from '@/utils/permissions';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import {
  TrendingUp,
  Plus,
  Search,
  Download,
  Calendar,
  DollarSign,
  Users,
  Target,
  Award,
  TrendingDown,
  BarChart3
} from 'lucide-react';

// 임시 매출 데이터
const sampleSales: Sales[] = [
  {
    id: '1',
    contractId: 'contract1',
    amount: 85000000,
    contractDate: new Date('2025-01-03'),
    salesPersonId: 'user1',
    salesPersonName: '이영업',
    teamId: 'team1',
    teamName: '1팀',
    commission: 2550000,
    mediaType: 'VIDEO',
    createdAt: new Date('2025-01-03'),
    updatedAt: new Date('2025-01-03'),
  },
  {
    id: '2',
    contractId: 'contract2',
    amount: 65000000,
    contractDate: new Date('2025-01-02'),
    salesPersonId: 'user2',
    salesPersonName: '박영업',
    teamId: 'team1',
    teamName: '1팀',
    commission: 1950000,
    mediaType: 'HYUNDAI',
    createdAt: new Date('2025-01-02'),
    updatedAt: new Date('2025-01-02'),
  },
  {
    id: '3',
    contractId: 'contract3',
    amount: 95000000,
    contractDate: new Date('2025-01-01'),
    salesPersonId: 'user3',
    salesPersonName: '최영업',
    teamId: 'team2',
    teamName: '2팀',
    commission: 2850000,
    mediaType: 'OTHER',
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
  },
];

// 팀별 순위 데이터
const teamRankings = [
  { rank: 1, teamName: '1팀', amount: 150000000, contracts: 2, growth: 15.5 },
  { rank: 2, teamName: '2팀', amount: 95000000, contracts: 1, growth: -5.2 },
  { rank: 3, teamName: '3팀', amount: 75000000, contracts: 1, growth: 8.3 },
];

// 개인별 순위 데이터
const individualRankings = [
  { rank: 1, name: '최영업', teamName: '2팀', amount: 95000000, contracts: 1 },
  { rank: 2, name: '이영업', teamName: '1팀', amount: 85000000, contracts: 1 },
  { rank: 3, name: '박영업', teamName: '1팀', amount: 65000000, contracts: 1 },
];

export default function SalesPage() {
  const { user } = useAuth();
  const [sales, setSales] = useState<Sales[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [periodFilter, setPeriodFilter] = useState('month');

  useEffect(() => {
    setSales(sampleSales);
  }, []);

  const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const totalContracts = sales.length;
  const averageContract = totalContracts > 0 ? totalSales / totalContracts : 0;
  const totalCommission = sales.reduce((sum, sale) => sum + (sale.commission || 0), 0);

  const canViewAllSales = user && hasPermission(user.role, 'view_all_sales');
  const canCreateContract = user && hasPermission(user.role, 'create_contracts');

  const filteredSales = sales.filter(sale => 
    sale.salesPersonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    formatCurrency(sale.amount).includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp className="h-7 w-7" />
            매출 관리
          </h1>
          <p className="text-gray-600 mt-1">
            매출 현황을 분석하고 성과를 추적하세요
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            리포트 다운로드
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            상세 분석
          </Button>
          {canCreateContract && (
            <Button asChild className="flex items-center gap-2">
              <Link href="/contracts/new">
                <Plus className="h-4 w-4" />
                계약 등록
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* 매출 요약 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">총 매출</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(totalSales)}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  +12.5% 전월 대비
                </p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">계약 건수</p>
                <p className="text-2xl font-bold text-gray-900">{totalContracts}</p>
                <p className="text-sm text-blue-600 mt-1">
                  +2건 전월 대비
                </p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">평균 계약액</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(averageContract)}
                </p>
                <p className="text-sm text-purple-600 mt-1">
                  +5.8% 전월 대비
                </p>
              </div>
              <div className="p-3 rounded-full bg-purple-100">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">총 수수료</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(totalCommission)}
                </p>
                <p className="text-sm text-orange-600 mt-1">
                  수수료율 3%
                </p>
              </div>
              <div className="p-3 rounded-full bg-orange-100">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 팀별 순위 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              팀별 매출 순위
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamRankings.map((team) => (
                <div 
                  key={team.rank}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      team.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                      team.rank === 2 ? 'bg-gray-100 text-gray-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {team.rank}
                    </div>
                    <div>
                      <p className="font-medium">{team.teamName}</p>
                      <p className="text-sm text-gray-600">
                        {team.contracts}건 계약
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(team.amount)}</p>
                    <div className="flex items-center gap-1">
                      {team.growth > 0 ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-600" />
                      )}
                      <span className={`text-xs ${
                        team.growth > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {team.growth > 0 ? '+' : ''}{team.growth}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 개인별 순위 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              개인별 매출 순위
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {individualRankings.map((person) => (
                <div 
                  key={person.rank}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      person.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                      person.rank === 2 ? 'bg-gray-100 text-gray-800' :
                      'bg-orange-100 text-orange-800'
                    }`}>
                      {person.rank}
                    </div>
                    <div>
                      <p className="font-medium">{person.name}</p>
                      <p className="text-sm text-gray-600">{person.teamName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{formatCurrency(person.amount)}</p>
                    <p className="text-sm text-gray-600">
                      {person.contracts}건 계약
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 매출 기록 테이블 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>매출 기록</CardTitle>
            <div className="flex items-center gap-4">
              <Select value={periodFilter} onValueChange={setPeriodFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">이번 주</SelectItem>
                  <SelectItem value="month">이번 달</SelectItem>
                  <SelectItem value="quarter">이번 분기</SelectItem>
                  <SelectItem value="year">올해</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="영업자명 또는 금액으로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>계약일</TableHead>
                  <TableHead>영업자</TableHead>
                  <TableHead>팀</TableHead>
                  <TableHead>계약금액</TableHead>
                  <TableHead>수수료</TableHead>
                  <TableHead>매체</TableHead>
                  <TableHead>상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell>{formatDate(sale.contractDate)}</TableCell>
                    <TableCell className="font-medium">{sale.salesPersonName}</TableCell>
                    <TableCell>{sale.teamName}</TableCell>
                    <TableCell className="font-bold text-green-600">
                      {formatCurrency(sale.amount)}
                    </TableCell>
                    <TableCell>
                      {sale.commission ? formatCurrency(sale.commission) : '-'}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {sale.mediaType === 'VIDEO' ? '영상' : 
                         sale.mediaType === 'HYUNDAI' ? '현대' : '기타'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800">
                        계약완료
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredSales.length === 0 && (
            <div className="text-center py-8">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">매출 기록이 없습니다.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}