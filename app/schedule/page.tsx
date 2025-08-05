'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Schedule } from '@/types';
import { formatDate, formatRelativeTime } from '@/utils/format';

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

import {
  Calendar,
  Plus,
  Search,
  Clock,
  User,
  Phone,
  Edit,
  Trash2,
  CalendarCheck,
  CalendarX,
  AlertCircle
} from 'lucide-react';

// 임시 일정 데이터
const sampleSchedules: Schedule[] = [
  {
    id: '1',
    title: '김철수님 BMW X5 상담',
    description: '2차 상담 진행, 계약 조건 협의',
    date: new Date('2025-01-05 14:00'),
    customerId: 'customer1',
    customerName: '김철수',
    userId: 'user1',
    userName: '이영업',
    isCustomerRelated: true,
    hasNotification: true,
    createdAt: new Date('2025-01-03'),
    updatedAt: new Date('2025-01-03'),
  },
  {
    id: '2',
    title: '이영희님 계약 체결',
    description: '현대 아반떼 계약서 작성 및 서명',
    date: new Date('2025-01-05 16:30'),
    customerId: 'customer2',
    customerName: '이영희',
    userId: 'user2',
    userName: '박영업',
    isCustomerRelated: true,
    hasNotification: true,
    createdAt: new Date('2025-01-04'),
    updatedAt: new Date('2025-01-04'),
  },
  {
    id: '3',
    title: '팀 회의',
    description: '월말 실적 점검 및 다음달 목표 설정',
    date: new Date('2025-01-06 10:00'),
    userId: 'leader1',
    userName: '영업팀장',
    isCustomerRelated: false,
    hasNotification: false,
    createdAt: new Date('2025-01-02'),
    updatedAt: new Date('2025-01-02'),
  },
  {
    id: '4',
    title: '시스템 교육',
    description: 'ERP 시스템 사용법 교육',
    date: new Date('2025-01-07 09:00'),
    userId: 'ceo1',
    userName: 'CEO 관리자',
    isCustomerRelated: false,
    hasNotification: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
  },
];

export default function SchedulePage() {
  const { user } = useAuth();
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'today' | 'week' | 'month' | 'all'>('today');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    setSchedules(sampleSchedules);
  }, []);

  // 오늘 날짜
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 일정 필터링
  const filteredSchedules = schedules.filter(schedule => {
    const matchesSearch = schedule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (schedule.customerName && schedule.customerName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    let matchesView = true;
    const scheduleDate = new Date(schedule.date);
    scheduleDate.setHours(0, 0, 0, 0);

    switch (viewMode) {
      case 'today':
        matchesView = scheduleDate.getTime() === today.getTime();
        break;
      case 'week':
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        matchesView = scheduleDate >= weekStart && scheduleDate <= weekEnd;
        break;
      case 'month':
        matchesView = scheduleDate.getMonth() === today.getMonth() && 
                     scheduleDate.getFullYear() === today.getFullYear();
        break;
      case 'all':
        matchesView = true;
        break;
    }

    return matchesSearch && matchesView;
  });

  // 통계 계산
  const todaySchedules = schedules.filter(s => {
    const scheduleDate = new Date(s.date);
    scheduleDate.setHours(0, 0, 0, 0);
    return scheduleDate.getTime() === today.getTime();
  });

  const upcomingSchedules = schedules.filter(s => {
    const scheduleDate = new Date(s.date);
    return scheduleDate > new Date();
  });

  const customerSchedules = schedules.filter(s => s.isCustomerRelated);

  // 일정이 지났는지 확인
  const isPast = (date: Date) => {
    return new Date(date) < new Date();
  };

  // 일정이 오늘인지 확인
  const isToday = (date: Date) => {
    const scheduleDate = new Date(date);
    scheduleDate.setHours(0, 0, 0, 0);
    return scheduleDate.getTime() === today.getTime();
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="h-7 w-7" />
            일정 관리
          </h1>
          <p className="text-gray-600 mt-1">
            고객 상담 일정과 업무 스케줄을 관리하세요
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                일정 등록
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>새 일정 등록</DialogTitle>
                <DialogDescription>
                  새로운 일정을 등록합니다.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">제목</Label>
                  <Input id="title" placeholder="일정 제목을 입력하세요" />
                </div>
                <div>
                  <Label htmlFor="date">날짜/시간</Label>
                  <Input 
                    id="date" 
                    type="datetime-local" 
                    defaultValue={new Date().toISOString().slice(0, 16)}
                  />
                </div>
                <div>
                  <Label htmlFor="customer">고객 (선택)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="고객을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">고객 관련 없음</SelectItem>
                      <SelectItem value="customer1">김철수님</SelectItem>
                      <SelectItem value="customer2">이영희님</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="description">설명</Label>
                  <textarea 
                    id="description"
                    className="w-full p-2 border rounded-md"
                    placeholder="일정에 대한 설명을 입력하세요"
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  취소
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>
                  등록
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">오늘 일정</p>
                <p className="text-xl font-bold">{todaySchedules.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">예정된 일정</p>
                <p className="text-xl font-bold">{upcomingSchedules.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">고객 관련</p>
                <p className="text-xl font-bold">{customerSchedules.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600">알림 설정</p>
                <p className="text-xl font-bold">
                  {schedules.filter(s => s.hasNotification).length}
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
                  placeholder="일정 제목 또는 고객명으로 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={viewMode === 'today' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('today')}
              >
                오늘
              </Button>
              <Button 
                variant={viewMode === 'week' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('week')}
              >
                이번주
              </Button>
              <Button 
                variant={viewMode === 'month' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('month')}
              >
                이번달
              </Button>
              <Button 
                variant={viewMode === 'all' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setViewMode('all')}
              >
                전체
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 일정 목록 */}
      <Card>
        <CardHeader>
          <CardTitle>
            일정 목록 ({filteredSchedules.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>날짜/시간</TableHead>
                  <TableHead>제목</TableHead>
                  <TableHead>고객</TableHead>
                  <TableHead>담당자</TableHead>
                  <TableHead>상태</TableHead>
                  <TableHead>알림</TableHead>
                  <TableHead>작업</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSchedules.map((schedule) => (
                  <TableRow 
                    key={schedule.id}
                    className={isToday(schedule.date) ? 'bg-blue-50' : ''}
                  >
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {formatDate(schedule.date, 'MM월 dd일')}
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDate(schedule.date, 'HH:mm')}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{schedule.title}</p>
                        {schedule.description && (
                          <p className="text-sm text-gray-600">{schedule.description}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {schedule.customerName ? (
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4 text-blue-600" />
                          <span>{schedule.customerName}</span>
                        </div>
                      ) : (
                        <Badge variant="outline">고객 관련 없음</Badge>
                      )}
                    </TableCell>
                    <TableCell>{schedule.userName}</TableCell>
                    <TableCell>
                      {isPast(schedule.date) ? (
                        <Badge variant="secondary">완료</Badge>
                      ) : isToday(schedule.date) ? (
                        <Badge className="bg-blue-100 text-blue-800">오늘</Badge>
                      ) : (
                        <Badge variant="outline">예정</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {schedule.hasNotification ? (
                        <Badge className="bg-green-100 text-green-800">
                          알림 ON
                        </Badge>
                      ) : (
                        <Badge variant="outline">알림 OFF</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {schedule.customerName && (
                          <Button size="sm" variant="ghost">
                            <Phone className="h-4 w-4" />
                          </Button>
                        )}
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredSchedules.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">조건에 맞는 일정이 없습니다.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}