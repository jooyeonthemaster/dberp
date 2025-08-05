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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Users, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Crown,
  User,
  TrendingUp,
  Target,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Award,
  BarChart3,
  UserPlus,
  Settings,
  Star
} from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

// 모의 팀 데이터
const mockTeams = [
  {
    id: 'TEAM-001',
    name: '영업 1팀',
    leaderId: 'USER-001',
    leaderName: '박팀장',
    leaderEmail: 'leader1@company.com',
    leaderPhone: '010-1111-2222',
    description: '프리미엄 브랜드 전담팀',
    memberCount: 5,
    location: '서울 강남구',
    target: 300000000,
    achievement: 245000000,
    contracts: 78,
    customers: 156,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-10'),
    status: 'ACTIVE',
  },
  {
    id: 'TEAM-002',
    name: '영업 2팀',
    leaderId: 'USER-002',
    leaderName: '김팀장',
    leaderEmail: 'leader2@company.com',
    leaderPhone: '010-2222-3333',
    description: '일반 브랜드 전담팀',
    memberCount: 4,
    location: '서울 강서구',
    target: 240000000,
    achievement: 198000000,
    contracts: 62,
    customers: 124,
    createdAt: new Date('2023-02-01'),
    updatedAt: new Date('2024-01-05'),
    status: 'ACTIVE',
  },
  {
    id: 'TEAM-003',
    name: '영업 3팀',
    leaderId: 'USER-003',
    leaderName: '이팀장',
    leaderEmail: 'leader3@company.com',
    leaderPhone: '010-3333-4444',
    description: '신규 고객 개발팀',
    memberCount: 4,
    location: '경기 성남시',
    target: 200000000,
    achievement: 167000000,
    contracts: 54,
    customers: 98,
    createdAt: new Date('2023-03-10'),
    updatedAt: new Date('2024-01-08'),
    status: 'ACTIVE',
  },
  {
    id: 'TEAM-004',
    name: '영업 4팀',
    leaderId: 'USER-004',
    leaderName: '최팀장',
    leaderEmail: 'leader4@company.com',
    leaderPhone: '010-4444-5555',
    description: '기존 고객 관리팀',
    memberCount: 3,
    location: '인천 남동구',
    target: 180000000,
    achievement: 134000000,
    contracts: 43,
    customers: 87,
    createdAt: new Date('2023-04-01'),
    updatedAt: new Date('2024-01-12'),
    status: 'ACTIVE',
  },
];

// 모의 팀원 데이터
const mockTeamMembers = [
  { id: 'USER-001', name: '박팀장', role: 'TEAM_LEADER', teamId: 'TEAM-001', email: 'leader1@company.com', phone: '010-1111-2222', joinDate: new Date('2023-01-15'), sales: 85000000, contracts: 27 },
  { id: 'USER-005', name: '김영업', role: 'TEAM_MEMBER', teamId: 'TEAM-001', email: 'kim@company.com', phone: '010-5555-6666', joinDate: new Date('2023-02-01'), sales: 45000000, contracts: 15 },
  { id: 'USER-006', name: '이판매', role: 'TEAM_MEMBER', teamId: 'TEAM-001', email: 'lee@company.com', phone: '010-6666-7777', joinDate: new Date('2023-03-15'), sales: 38000000, contracts: 12 },
  { id: 'USER-007', name: '박실적', role: 'TEAM_MEMBER', teamId: 'TEAM-001', email: 'park@company.com', phone: '010-7777-8888', joinDate: new Date('2023-04-01'), sales: 42000000, contracts: 14 },
  { id: 'USER-008', name: '정매출', role: 'TEAM_MEMBER', teamId: 'TEAM-001', email: 'jung@company.com', phone: '010-8888-9999', joinDate: new Date('2023-05-10'), sales: 35000000, contracts: 10 },
];

export default function TeamsPage() {
  const { user } = useAuth();
  const [teams, setTeams] = useState(mockTeams);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<typeof mockTeams[0] | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // 검색 필터링
  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.leaderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getAchievementRate = (achievement: number, target: number) => {
    return Math.round((achievement / target) * 100);
  };

  const getPerformanceBadge = (rate: number) => {
    if (rate >= 100) return { label: '목표 달성', color: 'bg-green-100 text-green-800' };
    if (rate >= 80) return { label: '우수', color: 'bg-blue-100 text-blue-800' };
    if (rate >= 60) return { label: '양호', color: 'bg-yellow-100 text-yellow-800' };
    return { label: '개선 필요', color: 'bg-red-100 text-red-800' };
  };

  const handleCreateTeam = () => {
    // 팀 생성 로직
    setIsCreateDialogOpen(false);
  };

  const handleEditTeam = (team: typeof mockTeams[0]) => {
    setSelectedTeam(team);
    setIsEditDialogOpen(true);
  };

  const handleDeleteTeam = (teamId: string) => {
    if (confirm('정말로 이 팀을 삭제하시겠습니까?')) {
      setTeams(teams.filter(team => team.id !== teamId));
    }
  };

  const TeamMemberList = ({ teamId }: { teamId: string }) => {
    const teamMembers = mockTeamMembers.filter(member => member.teamId === teamId);
    
    return (
      <div className="space-y-3">
        {teamMembers.map((member) => (
          <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{member.name}</p>
                  {member.role === 'TEAM_LEADER' && (
                    <Crown className="h-4 w-4 text-yellow-500" />
                  )}
                </div>
                <p className="text-sm text-gray-500">{member.email}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(member.sales)}</p>
              <p className="text-sm text-gray-500">{member.contracts}건</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">팀 관리</h1>
          <p className="text-gray-600 mt-1">영업팀을 관리하고 성과를 분석합니다</p>
        </div>
        <div className="flex gap-3">
          <div className="flex border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              카드뷰
            </Button>
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
            >
              테이블뷰
            </Button>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                새 팀 생성
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>새 팀 생성</DialogTitle>
                <DialogDescription>
                  새로운 영업팀을 생성합니다
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="teamName">팀 이름</Label>
                  <Input id="teamName" placeholder="팀 이름을 입력하세요" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamDescription">팀 설명</Label>
                  <Input id="teamDescription" placeholder="팀의 역할과 목적을 설명하세요" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamLocation">위치</Label>
                  <Input id="teamLocation" placeholder="팀 위치를 입력하세요" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teamTarget">목표 매출</Label>
                  <Input id="teamTarget" type="number" placeholder="월 목표 매출을 입력하세요" />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    취소
                  </Button>
                  <Button onClick={handleCreateTeam}>생성</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 전체 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">전체 팀</p>
                <p className="text-2xl font-bold">{teams.length}개</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">전체 팀원</p>
                <p className="text-2xl font-bold">{teams.reduce((sum, team) => sum + team.memberCount, 0)}명</p>
              </div>
              <User className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">전체 매출</p>
                <p className="text-2xl font-bold">
                  {formatCurrency(teams.reduce((sum, team) => sum + team.achievement, 0))}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">평균 달성률</p>
                <p className="text-2xl font-bold">
                  {Math.round(
                    teams.reduce((sum, team) => sum + getAchievementRate(team.achievement, team.target), 0) / teams.length
                  )}%
                </p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 검색 */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="팀 검색 (팀명, 팀장명, 설명)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* 팀 목록 - 카드뷰 */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeams.map((team) => {
            const achievementRate = getAchievementRate(team.achievement, team.target);
            const performanceBadge = getPerformanceBadge(achievementRate);

            return (
              <Card key={team.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      {team.name}
                    </CardTitle>
                    <Badge className={performanceBadge.color}>
                      {performanceBadge.label}
                    </Badge>
                  </div>
                  <CardDescription>{team.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* 팀장 정보 */}
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Avatar>
                      <AvatarFallback>{team.leaderName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{team.leaderName}</p>
                        <Crown className="h-4 w-4 text-yellow-500" />
                      </div>
                      <p className="text-sm text-gray-500">팀장</p>
                    </div>
                  </div>

                  {/* 성과 지표 */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">매출 달성률</span>
                      <span className="font-semibold">{achievementRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(achievementRate, 100)}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">달성</p>
                        <p className="font-semibold">{formatCurrency(team.achievement)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">목표</p>
                        <p className="font-semibold">{formatCurrency(team.target)}</p>
                      </div>
                    </div>
                  </div>

                  {/* 기타 정보 */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t text-sm">
                    <div>
                      <p className="text-gray-600">팀원</p>
                      <p className="font-semibold">{team.memberCount}명</p>
                    </div>
                    <div>
                      <p className="text-gray-600">계약</p>
                      <p className="font-semibold">{team.contracts}건</p>
                    </div>
                  </div>

                  {/* 액션 버튼 */}
                  <div className="flex gap-2 pt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setSelectedTeam(team)}
                    >
                      상세보기
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditTeam(team)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => handleDeleteTeam(team.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* 팀 목록 - 테이블뷰 */}
      {viewMode === 'table' && (
        <Card>
          <CardHeader>
            <CardTitle>팀 목록</CardTitle>
            <CardDescription>
              총 {filteredTeams.length}개의 팀이 있습니다
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>팀명</TableHead>
                    <TableHead>팀장</TableHead>
                    <TableHead>팀원</TableHead>
                    <TableHead>위치</TableHead>
                    <TableHead>목표</TableHead>
                    <TableHead>달성</TableHead>
                    <TableHead>달성률</TableHead>
                    <TableHead>계약</TableHead>
                    <TableHead>작업</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTeams.map((team) => {
                    const achievementRate = getAchievementRate(team.achievement, team.target);
                    const performanceBadge = getPerformanceBadge(achievementRate);

                    return (
                      <TableRow key={team.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{team.name}</p>
                            <p className="text-sm text-gray-500">{team.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{team.leaderName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{team.leaderName}</p>
                              <p className="text-sm text-gray-500">{team.leaderPhone}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{team.memberCount}명</TableCell>
                        <TableCell>{team.location}</TableCell>
                        <TableCell>{formatCurrency(team.target)}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(team.achievement)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{achievementRate}%</span>
                            <Badge className={performanceBadge.color}>
                              {performanceBadge.label}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>{team.contracts}건</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedTeam(team)}
                            >
                              보기
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditTeam(team)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteTeam(team.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 팀 상세 다이얼로그 */}
      {selectedTeam && (
        <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                {selectedTeam.name} 상세 정보
              </DialogTitle>
              <DialogDescription>
                팀의 상세 정보와 구성원을 확인할 수 있습니다
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              {/* 팀 기본 정보 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">팀 정보</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">팀명</Label>
                      <p className="font-medium">{selectedTeam.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">설명</Label>
                      <p>{selectedTeam.description}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">위치</Label>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {selectedTeam.location}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">생성일</Label>
                      <p>{format(selectedTeam.createdAt, 'yyyy년 MM월 dd일', { locale: ko })}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Crown className="h-5 w-5 text-yellow-500" />
                      팀장 정보
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-sm text-gray-500">이름</Label>
                      <p className="font-medium">{selectedTeam.leaderName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">이메일</Label>
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {selectedTeam.leaderEmail}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-500">연락처</Label>
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {selectedTeam.leaderPhone}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* 성과 지표 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    성과 지표
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">매출 달성</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {formatCurrency(selectedTeam.achievement)}
                      </p>
                      <p className="text-sm text-gray-500">
                        목표: {formatCurrency(selectedTeam.target)}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">달성률</p>
                      <p className="text-2xl font-bold text-green-600">
                        {getAchievementRate(selectedTeam.achievement, selectedTeam.target)}%
                      </p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">계약 건수</p>
                      <p className="text-2xl font-bold text-purple-600">{selectedTeam.contracts}건</p>
                      <p className="text-sm text-gray-500">
                        고객: {selectedTeam.customers}명
                      </p>
                    </div>
                  </div>
                  
                  {/* 달성률 진행 바 */}
                  <div className="mt-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-gray-600">목표 달성률</span>
                      <span className="text-sm font-medium">
                        {getAchievementRate(selectedTeam.achievement, selectedTeam.target)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min(getAchievementRate(selectedTeam.achievement, selectedTeam.target), 100)}%` 
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 팀원 목록 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <UserPlus className="h-5 w-5" />
                    팀원 목록 ({selectedTeam.memberCount}명)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <TeamMemberList teamId={selectedTeam.id} />
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* 팀 편집 다이얼로그 */}
      {isEditDialogOpen && selectedTeam && (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>팀 정보 수정</DialogTitle>
              <DialogDescription>
                {selectedTeam.name}의 정보를 수정합니다
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="editTeamName">팀 이름</Label>
                <Input id="editTeamName" defaultValue={selectedTeam.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeamDescription">팀 설명</Label>
                <Input id="editTeamDescription" defaultValue={selectedTeam.description} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeamLocation">위치</Label>
                <Input id="editTeamLocation" defaultValue={selectedTeam.location} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editTeamTarget">목표 매출</Label>
                <Input id="editTeamTarget" type="number" defaultValue={selectedTeam.target} />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                  취소
                </Button>
                <Button onClick={() => setIsEditDialogOpen(false)}>
                  수정
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}