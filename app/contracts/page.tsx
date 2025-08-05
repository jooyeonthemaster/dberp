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
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Trash2, 
  Calendar,
  DollarSign,
  User,
  Car,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

// 모의 계약 데이터
const mockContracts = [
  {
    id: 'CONTRACT-001',
    customerId: 'CUST-001',
    customerName: '김철수',
    customerPhone: '010-1234-5678',
    customerEmail: 'kim@example.com',
    carModel: 'BMW X5',
    contractPeriod: 36,
    deposit: 5000000,
    depositPercentage: 10,
    prepayment: 2000000,
    prepaymentPercentage: 4,
    annualMileage: 20000,
    contractorName: '김철수',
    contractorPhone: '010-1234-5678',
    contractDate: new Date('2024-01-15'),
    monthlyRental: 800000,
    totalAmount: 28800000,
    salesPersonId: 'USER-001',
    salesPersonName: '박영업',
    teamId: 'TEAM-001',
    teamName: '영업 1팀',
    commission: 2880000,
    status: 'ACTIVE',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'CONTRACT-002',
    customerId: 'CUST-002',
    customerName: '이영희',
    customerPhone: '010-2345-6789',
    customerEmail: 'lee@example.com',
    carModel: '현대 그랜저',
    contractPeriod: 24,
    deposit: 3000000,
    depositPercentage: 15,
    prepayment: 1000000,
    prepaymentPercentage: 5,
    annualMileage: 15000,
    contractorName: '이영희',
    contractorPhone: '010-2345-6789',
    contractDate: new Date('2024-02-01'),
    monthlyRental: 600000,
    totalAmount: 14400000,
    salesPersonId: 'USER-002',
    salesPersonName: '최영업',
    teamId: 'TEAM-001',
    teamName: '영업 1팀',
    commission: 1440000,
    status: 'PENDING',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
  {
    id: 'CONTRACT-003',
    customerId: 'CUST-003',
    customerName: '박민수',
    customerPhone: '010-3456-7890',
    customerEmail: 'park@example.com',
    carModel: '기아 K9',
    contractPeriod: 48,
    deposit: 7000000,
    depositPercentage: 12,
    prepayment: 3000000,
    prepaymentPercentage: 5,
    annualMileage: 25000,
    contractorName: '박민수',
    contractorPhone: '010-3456-7890',
    contractDate: new Date('2024-03-10'),
    monthlyRental: 1200000,
    totalAmount: 57600000,
    salesPersonId: 'USER-001',
    salesPersonName: '박영업',
    teamId: 'TEAM-001',
    teamName: '영업 1팀',
    commission: 5760000,
    status: 'COMPLETED',
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-03-10'),
  },
];

const CONTRACT_STATUSES = {
  PENDING: { label: '대기중', color: 'bg-yellow-100 text-yellow-800' },
  ACTIVE: { label: '진행중', color: 'bg-green-100 text-green-800' },
  COMPLETED: { label: '완료', color: 'bg-blue-100 text-blue-800' },
  CANCELLED: { label: '취소', color: 'bg-red-100 text-red-800' },
  EXPIRED: { label: '만료', color: 'bg-gray-100 text-gray-800' },
};

export default function ContractsPage() {
  const { user } = useAuth();
  const [contracts, setContracts] = useState(mockContracts);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedContract, setSelectedContract] = useState<typeof mockContracts[0] | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  // 계약 통계 계산
  const contractStats = {
    total: contracts.length,
    active: contracts.filter(c => c.status === 'ACTIVE').length,
    pending: contracts.filter(c => c.status === 'PENDING').length,
    completed: contracts.filter(c => c.status === 'COMPLETED').length,
    totalValue: contracts.reduce((sum, c) => sum + c.totalAmount, 0),
    monthlyRevenue: contracts.filter(c => c.status === 'ACTIVE').reduce((sum, c) => sum + c.monthlyRental, 0),
  };

  // 필터링된 계약 목록
  const filteredContracts = contracts.filter(contract => {
    const matchesSearch = searchTerm === '' || 
      contract.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.carModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || contract.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
    }).format(amount);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="h-4 w-4" />;
      case 'ACTIVE':
        return <CheckCircle className="h-4 w-4" />;
      case 'COMPLETED':
        return <CheckCircle className="h-4 w-4" />;
      case 'CANCELLED':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">계약 관리</h1>
          <p className="text-gray-600 mt-1">자동차 리스/렌탈 계약서를 관리합니다</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            엑셀 다운로드
          </Button>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                새 계약서
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>새 계약서 작성</DialogTitle>
                <DialogDescription>
                  새로운 자동차 리스/렌탈 계약서를 작성합니다
                </DialogDescription>
              </DialogHeader>
              {/* 여기에 계약서 작성 폼이 들어갑니다 */}
              <div className="space-y-6 py-4">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    계약서 작성 기능은 고객 DB와 연동하여 구현됩니다.
                  </AlertDescription>
                </Alert>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">전체 계약</p>
                <p className="text-2xl font-bold">{contractStats.total}건</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">진행중 계약</p>
                <p className="text-2xl font-bold text-green-600">{contractStats.active}건</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">계약 총액</p>
                <p className="text-2xl font-bold">{formatCurrency(contractStats.totalValue)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">월 수익</p>
                <p className="text-2xl font-bold text-orange-600">{formatCurrency(contractStats.monthlyRevenue)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 검색 및 필터 */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="계약서 검색 (고객명, 차종, 계약번호)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">전체 상태</SelectItem>
                  <SelectItem value="PENDING">대기중</SelectItem>
                  <SelectItem value="ACTIVE">진행중</SelectItem>
                  <SelectItem value="COMPLETED">완료</SelectItem>
                  <SelectItem value="CANCELLED">취소</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 계약 목록 */}
      <Card>
        <CardHeader>
          <CardTitle>계약 목록</CardTitle>
          <CardDescription>
            총 {filteredContracts.length}건의 계약이 있습니다
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>계약번호</TableHead>
                  <TableHead>고객정보</TableHead>
                  <TableHead>차종</TableHead>
                  <TableHead>계약기간</TableHead>
                  <TableHead>월 렌탈료</TableHead>
                  <TableHead>계약금액</TableHead>
                  <TableHead>담당자</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>계약일</TableHead>
                  <TableHead>작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContracts.map((contract) => (
                  <TableRow key={contract.id}>
                    <TableCell className="font-medium">{contract.id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{contract.customerName}</p>
                        <p className="text-sm text-gray-500">{contract.customerPhone}</p>
                      </div>
                    </TableCell>
                    <TableCell>{contract.carModel}</TableCell>
                    <TableCell>{contract.contractPeriod}개월</TableCell>
                    <TableCell>{formatCurrency(contract.monthlyRental)}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(contract.totalAmount)}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{contract.salesPersonName}</p>
                        <p className="text-sm text-gray-500">{contract.teamName}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={CONTRACT_STATUSES[contract.status as keyof typeof CONTRACT_STATUSES].color}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(contract.status)}
                          {CONTRACT_STATUSES[contract.status as keyof typeof CONTRACT_STATUSES].label}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(contract.contractDate, 'yyyy.MM.dd', { locale: ko })}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedContract(contract)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* 계약 상세 다이얼로그 */}
      {selectedContract && (
        <Dialog open={!!selectedContract} onOpenChange={() => setSelectedContract(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>계약 상세 정보</DialogTitle>
              <DialogDescription>
                계약번호: {selectedContract.id}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* 계약 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="h-5 w-5" />
                      고객 정보
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">고객명</Label>
                      <p className="font-medium">{selectedContract.customerName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">연락처</Label>
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {selectedContract.customerPhone}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">이메일</Label>
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {selectedContract.customerEmail}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Car className="h-5 w-5" />
                      차량 정보
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">차종</Label>
                      <p className="font-medium">{selectedContract.carModel}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">연간 주행거리</Label>
                      <p>{selectedContract.annualMileage.toLocaleString()}km</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">계약기간</Label>
                      <p>{selectedContract.contractPeriod}개월</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 계약 금액 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    계약 금액
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="text-sm text-gray-500">보증금</Label>
                      <p className="text-lg font-semibold">{formatCurrency(selectedContract.deposit)}</p>
                      <p className="text-sm text-gray-500">({selectedContract.depositPercentage}%)</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">선납금</Label>
                      <p className="text-lg font-semibold">{formatCurrency(selectedContract.prepayment)}</p>
                      <p className="text-sm text-gray-500">({selectedContract.prepaymentPercentage}%)</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">월 렌탈료</Label>
                      <p className="text-lg font-semibold text-blue-600">{formatCurrency(selectedContract.monthlyRental)}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <Label className="text-base text-gray-700">총 계약금액</Label>
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(selectedContract.totalAmount)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 담당자 및 기타 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">담당자 정보</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">담당 영업자</Label>
                      <p className="font-medium">{selectedContract.salesPersonName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">소속 팀</Label>
                      <p>{selectedContract.teamName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">수수료</Label>
                      <p className="text-green-600 font-medium">{formatCurrency(selectedContract.commission)}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      계약 일정
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">계약일</Label>
                      <p className="font-medium">
                        {format(selectedContract.contractDate, 'yyyy년 MM월 dd일', { locale: ko })}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">만료일</Label>
                      <p>
                        {format(
                          new Date(selectedContract.contractDate.getTime() + selectedContract.contractPeriod * 30 * 24 * 60 * 60 * 1000),
                          'yyyy년 MM월 dd일',
                          { locale: ko }
                        )}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">상태</Label>
                      <div>
                        <Badge className={CONTRACT_STATUSES[selectedContract.status as keyof typeof CONTRACT_STATUSES].color}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(selectedContract.status)}
                            {CONTRACT_STATUSES[selectedContract.status as keyof typeof CONTRACT_STATUSES].label}
                          </div>
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}