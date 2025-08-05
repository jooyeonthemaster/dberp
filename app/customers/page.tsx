'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useCustomerStore } from '@/stores/customerStore';
import { Customer, CustomerStatus, MediaType } from '@/types';
import { CUSTOMER_STATUS, CUSTOMER_STATUS_COLORS, MEDIA_TYPES } from '@/constants';
import { formatDate, formatPhoneNumber } from '@/utils/format';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import {
  Database,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Phone,
  Calendar,
  Share,
  Trash2,
  Download,
  Upload,
  Users,
  Eye
} from 'lucide-react';

// 임시 데이터 (나중에 Firebase에서 가져올 예정)
const sampleCustomers: Customer[] = [
  {
    id: '1',
    name: '김철수',
    phone: '010-1234-5678',
    desiredCarModel: 'BMW X5',
    mediaType: 'VIDEO',
    status: 'CONSULTING',
    registeredAt: new Date('2025-01-03'),
    assignedTo: 'user1',
    assignedToName: '이영업',
    teamId: 'team1',
    teamName: '1팀',
    lastContactDate: new Date('2025-01-04'),
    notes: '관심도 높음, 2차 상담 예정',
    createdAt: new Date('2025-01-03'),
    updatedAt: new Date('2025-01-04'),
  },
  {
    id: '2',
    name: '이영희',
    phone: '010-9876-5432',
    desiredCarModel: '현대 아반떼',
    mediaType: 'HYUNDAI',
    status: 'PROSPECT',
    registeredAt: new Date('2025-01-02'),
    assignedTo: 'user2',
    assignedToName: '박영업',
    teamId: 'team1',
    teamName: '1팀',
    lastContactDate: new Date('2025-01-03'),
    createdAt: new Date('2025-01-02'),
    updatedAt: new Date('2025-01-03'),
  },
  {
    id: '3',
    name: '박민수',
    phone: '010-5555-7777',
    desiredCarModel: '제네시스 G80',
    mediaType: 'OTHER',
    status: 'WAITING',
    registeredAt: new Date('2025-01-05'),
    teamId: 'team2',
    teamName: '2팀',
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-05'),
  },
];

export default function CustomersPage() {
  const { user } = useAuth();
  const { customers, selectedCustomers, filters, setCustomers, setFilters, toggleCustomerSelection, clearSelection } = useCustomerStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<CustomerStatus | 'all'>('all');
  const [mediaFilter, setMediaFilter] = useState<MediaType | 'all'>('all');

  // 임시로 샘플 데이터 로드
  useEffect(() => {
    setCustomers(sampleCustomers);
  }, [setCustomers]);

  // 필터링된 고객 목록
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm) ||
                         customer.desiredCarModel.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
    const matchesMedia = mediaFilter === 'all' || customer.mediaType === mediaFilter;
    
    return matchesSearch && matchesStatus && matchesMedia;
  });

  const canCreateCustomer = user && hasPermission(user.role, 'create_customer');
  const canEditCustomer = user && hasPermission(user.role, 'edit_customer');
  const canDistributeCustomers = user && hasPermission(user.role, 'distribute_customers');

  const handleStatusChange = (customerId: string, newStatus: CustomerStatus) => {
    // TODO: Firebase 업데이트 로직
    console.log('Status change:', customerId, newStatus);
  };

  const handleDistribute = () => {
    if (selectedCustomers.length === 0) {
      alert('분배할 고객을 선택해주세요.');
      return;
    }
    // TODO: 분배 다이얼로그 열기
    console.log('Distribute customers:', selectedCustomers);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Database className="h-7 w-7" />
            고객 DB 관리
          </h1>
          <p className="text-gray-600 mt-1">
            고객 정보를 관리하고 상태를 추적하세요
          </p>
        </div>
        <div className="flex items-center gap-2">
          {canDistributeCustomers && selectedCustomers.length > 0 && (
            <Button 
              variant="outline" 
              onClick={handleDistribute}
              className="flex items-center gap-2"
            >
              <Share className="h-4 w-4" />
              분배 ({selectedCustomers.length})
            </Button>
          )}
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            내보내기
          </Button>
          {canCreateCustomer && (
            <Button asChild className="flex items-center gap-2">
              <Link href="/customers/new">
                <Plus className="h-4 w-4" />
                고객 등록
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">전체 고객</p>
                <p className="text-xl font-bold">{customers.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">상담중</p>
                <p className="text-xl font-bold">
                  {customers.filter(c => c.status === 'CONSULTING').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-sm text-gray-600">대기중</p>
                <p className="text-xl font-bold">
                  {customers.filter(c => c.status === 'WAITING').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">계약완료</p>
                <p className="text-xl font-bold">
                  {customers.filter(c => c.status === 'CONTRACTED').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 필터 및 검색 */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="고객명, 전화번호, 차종으로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as CustomerStatus | 'all')}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="상태 필터" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 상태</SelectItem>
                {Object.entries(CUSTOMER_STATUS).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={mediaFilter} onValueChange={(value) => setMediaFilter(value as MediaType | 'all')}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="매체 필터" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">모든 매체</SelectItem>
                {Object.entries(MEDIA_TYPES).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 고객 목록 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>고객 목록 ({filteredCustomers.length})</span>
            {selectedCustomers.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearSelection}>
                선택 해제
              </Button>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <input
                      type="checkbox"
                      checked={selectedCustomers.length === filteredCustomers.length && filteredCustomers.length > 0}
                      onChange={(e) => {
                        if (e.target.checked) {
                          // TODO: 전체 선택 로직
                        } else {
                          clearSelection();
                        }
                      }}
                    />
                  </TableHead>
                  <TableHead>고객명</TableHead>
                  <TableHead>연락처</TableHead>
                  <TableHead>희망차종</TableHead>
                  <TableHead>매체</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>담당자</TableHead>
                  <TableHead>등록일</TableHead>
                  <TableHead>최근연락</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedCustomers.includes(customer.id)}
                        onChange={() => toggleCustomerSelection(customer.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{customer.name}</TableCell>
                    <TableCell>{formatPhoneNumber(customer.phone)}</TableCell>
                    <TableCell>{customer.desiredCarModel}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{MEDIA_TYPES[customer.mediaType]}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={CUSTOMER_STATUS_COLORS[customer.status]}>
                        {CUSTOMER_STATUS[customer.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {customer.assignedToName ? (
                        <div>
                          <p className="text-sm font-medium">{customer.assignedToName}</p>
                          <p className="text-xs text-gray-500">{customer.teamName}</p>
                        </div>
                      ) : (
                        <Badge variant="outline">미배정</Badge>
                      )}
                    </TableCell>
                    <TableCell>{formatDate(customer.registeredAt)}</TableCell>
                    <TableCell>
                      {customer.lastContactDate ? formatDate(customer.lastContactDate) : '-'}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>작업</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild>
                            <Link href={`/customers/${customer.id}`}>
                              <Eye className="h-4 w-4 mr-2" />
                              상세보기
                            </Link>
                          </DropdownMenuItem>
                          {canEditCustomer && (
                            <DropdownMenuItem asChild>
                              <Link href={`/customers/${customer.id}/edit`}>
                                <Edit className="h-4 w-4 mr-2" />
                                편집
                              </Link>
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>
                            <Phone className="h-4 w-4 mr-2" />
                            전화걸기
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="h-4 w-4 mr-2" />
                            일정 등록
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredCustomers.length === 0 && (
            <div className="text-center py-8">
              <Database className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">조건에 맞는 고객이 없습니다.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}