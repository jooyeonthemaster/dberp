// 사용자 역할 타입
export type UserRole = 'CEO' | 'TEAM_LEADER' | 'TEAM_MEMBER';

// 사용자 정보 타입
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  teamId?: string;
  teamName?: string;
  createdAt: Date;
  updatedAt: Date;
}

// 고객 DB 상태 타입
export type CustomerStatus = 
  | 'WAITING'     // 대기
  | 'PROSPECT'    // 가망건
  | 'CONSULTING'  // 상담중
  | 'CONTRACTING' // 계약중
  | 'CONTRACTED'  // 계약 완료
  | 'BAD'         // 불량
  | 'ABSENT'      // 부재
  | 'COLLECTED';  // 수거됨

// 매체 타입
export type MediaType = 'VIDEO' | 'HYUNDAI' | 'OTHER';

// 고객 DB 정보 타입
export interface Customer {
  id: string;
  name: string;
  phone: string;
  desiredCarModel: string; // 희망 차종 (BMW X5, 현대 아반떼 등)
  mediaType: MediaType;
  status: CustomerStatus;
  registeredAt: Date;
  assignedTo?: string; // 담당자 ID
  assignedToName?: string; // 담당자 이름
  teamId?: string;
  teamName?: string;
  lastContactDate?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// 계약 정보 타입
export interface Contract {
  id: string;
  customerId: string;
  customerName: string;
  contractPeriod: number; // 계약일수 (개월)
  deposit: number; // 보증금 (원)
  depositPercentage?: number; // 보증금 (%)
  prepayment: number; // 선납금 (원)
  prepaymentPercentage?: number; // 선납금 (%)
  annualMileage: number; // 연간주행거리
  contractorName: string; // 명의자명
  contractorPhone: string; // 명의자 연락처
  contractDate: Date; // 계약일
  monthlyRental: number; // 월 렌탈료
  totalAmount: number; // 계약 금액
  salesPersonId: string; // 담당 영업자 ID
  salesPersonName: string; // 담당 영업자 이름
  teamId: string;
  teamName: string;
  commission?: number; // 수수료/커미션
  createdAt: Date;
  updatedAt: Date;
}

// 매출 데이터 타입
export interface Sales {
  id: string;
  contractId: string;
  amount: number; // 매출 금액
  contractDate: Date; // 계약 체결일
  salesPersonId: string; // 담당 영업자 ID
  salesPersonName: string; // 담당 영업자 이름
  teamId: string;
  teamName: string;
  commission?: number; // 수수료/커미션
  mediaType: MediaType; // 매체별 구분
  createdAt: Date;
  updatedAt: Date;
}

// 알림 타입
export type NotificationType = 'DB_DISTRIBUTION' | 'ANNOUNCEMENT' | 'SCHEDULE_REMINDER';

// 알림 정보 타입
export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  targetUserId?: string; // 특정 사용자 대상
  targetTeamId?: string; // 특정 팀 대상
  isGlobal?: boolean; // 전체 공지
  isRead: boolean;
  createdBy: string; // 생성자 ID
  createdByName: string; // 생성자 이름
  createdAt: Date;
  readAt?: Date;
}

// 팀 정보 타입
export interface Team {
  id: string;
  name: string;
  leaderId: string; // 팀장 ID
  leaderName: string; // 팀장 이름
  memberCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// 일정 타입
export interface Schedule {
  id: string;
  title: string;
  description?: string;
  date: Date;
  customerId?: string; // 고객 관련 일정인 경우
  customerName?: string;
  userId: string; // 일정 소유자
  userName: string;
  isCustomerRelated: boolean; // DB 관련 일정 여부
  hasNotification: boolean; // 알림 여부
  createdAt: Date;
  updatedAt: Date;
}

// DB 분배 기록 타입
export interface DistributionHistory {
  id: string;
  customerIds: string[]; // 분배된 고객 ID 목록
  fromUserId: string; // 분배자 ID
  fromUserName: string; // 분배자 이름
  toUserId: string; // 수신자 ID
  toUserName: string; // 수신자 이름
  memo?: string; // 분배 메모
  distributedAt: Date;
}

// 매출 통계 타입
export interface SalesStats {
  period: 'monthly' | 'quarterly' | 'yearly';
  year: number;
  month?: number;
  quarter?: number;
  totalAmount: number;
  contractCount: number;
  teamStats: {
    teamId: string;
    teamName: string;
    amount: number;
    contractCount: number;
  }[];
  individualStats: {
    userId: string;
    userName: string;
    teamId: string;
    teamName: string;
    amount: number;
    contractCount: number;
  }[];
}