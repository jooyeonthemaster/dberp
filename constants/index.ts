import { UserRole, CustomerStatus, MediaType, NotificationType } from '@/types';

// 사용자 역할 상수
export const USER_ROLES: Record<UserRole, string> = {
  CEO: 'CEO / 최고관리자',
  TEAM_LEADER: '팀장',
  TEAM_MEMBER: '팀원 / 영업자',
};

// 고객 상태 상수
export const CUSTOMER_STATUS: Record<CustomerStatus, string> = {
  WAITING: '대기',
  PROSPECT: '가망건',
  CONSULTING: '상담중',
  CONTRACTING: '계약중',
  CONTRACTED: '계약 완료',
  BAD: '불량',
  ABSENT: '부재',
  COLLECTED: '수거됨',
};

// 고객 상태별 색상 (Tailwind CSS 클래스)
export const CUSTOMER_STATUS_COLORS: Record<CustomerStatus, string> = {
  WAITING: 'bg-gray-100 text-gray-800',
  PROSPECT: 'bg-blue-100 text-blue-800',
  CONSULTING: 'bg-yellow-100 text-yellow-800',
  CONTRACTING: 'bg-orange-100 text-orange-800',
  CONTRACTED: 'bg-green-100 text-green-800',
  BAD: 'bg-red-100 text-red-800',
  ABSENT: 'bg-red-100 text-red-800',
  COLLECTED: 'bg-gray-100 text-gray-800',
};

// 매체 타입 상수
export const MEDIA_TYPES: Record<MediaType, string> = {
  VIDEO: '영상',
  HYUNDAI: '현대',
  OTHER: '기타',
};

// 알림 타입 상수
export const NOTIFICATION_TYPES: Record<NotificationType, string> = {
  DB_DISTRIBUTION: 'DB 분배',
  ANNOUNCEMENT: '공지사항',
  SCHEDULE_REMINDER: '일정 알림',
};

// 권한별 접근 가능한 기능
export const PERMISSIONS = {
  CEO: [
    'view_all_customers',
    'create_customer',
    'edit_customer',
    'delete_customer',
    'distribute_customers',
    'collect_bad_customers',
    'view_all_sales',
    'view_all_stats',
    'manage_teams',
    'manage_users',
    'system_settings',
    'global_announcements',
  ],
  TEAM_LEADER: [
    'view_team_customers',
    'edit_team_customers',
    'distribute_team_customers',
    'view_team_sales',
    'view_team_stats',
    'team_announcements',
    'manage_team_members',
  ],
  TEAM_MEMBER: [
    'view_assigned_customers',
    'edit_assigned_customers',
    'view_own_sales',
    'view_own_stats',
    'create_contracts',
  ],
} as const;

// 계약 기간 옵션 (개월)
export const CONTRACT_PERIODS = [12, 24, 36, 48, 60];

// 연간 주행거리 옵션 (km)
export const ANNUAL_MILEAGE_OPTIONS = [
  10000, 15000, 20000, 25000, 30000, 40000, 50000,
];

// 인기 차종 목록
export const POPULAR_CAR_MODELS = [
  'BMW X5',
  'BMW X3',
  'BMW 520i',
  '현대 아반떼',
  '현대 소나타',
  '현대 그랜저',
  '기아 K5',
  '기아 K7',
  '기아 K9',
  '제네시스 G80',
  '제네시스 G90',
  '제네시스 GV70',
  '제네시스 GV80',
  '벤츠 E클래스',
  '벤츠 S클래스',
  '아우디 A6',
  '아우디 Q5',
  '아우디 Q7',
];

// 페이지 사이즈 옵션
export const PAGE_SIZES = [10, 25, 50, 100];

// 날짜 포맷
export const DATE_FORMATS = {
  DISPLAY: 'yyyy-MM-dd',
  DISPLAY_WITH_TIME: 'yyyy-MM-dd HH:mm',
  API: 'yyyy-MM-dd\'T\'HH:mm:ss.SSSxxx',
} as const;