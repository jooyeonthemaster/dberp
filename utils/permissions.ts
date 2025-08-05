import { UserRole } from '@/types';
import { PERMISSIONS } from '@/constants';

/**
 * 사용자 역할에 따른 권한 확인
 */
export function hasPermission(userRole: UserRole, permission: string): boolean {
  return (PERMISSIONS[userRole] as readonly string[]).includes(permission);
}

/**
 * 사용자가 특정 고객에 대한 접근 권한이 있는지 확인
 */
export function canAccessCustomer(
  userRole: UserRole,
  userId: string,
  customerId: string,
  customerAssignedTo?: string,
  customerTeamId?: string,
  userTeamId?: string
): boolean {
  // CEO는 모든 고객에 접근 가능
  if (userRole === 'CEO') {
    return true;
  }
  
  // 팀장은 자신의 팀 고객에 접근 가능
  if (userRole === 'TEAM_LEADER') {
    return customerTeamId === userTeamId;
  }
  
  // 팀원은 자신에게 배정된 고객에만 접근 가능
  if (userRole === 'TEAM_MEMBER') {
    return customerAssignedTo === userId;
  }
  
  return false;
}

/**
 * 사용자가 특정 팀에 대한 접근 권한이 있는지 확인
 */
export function canAccessTeam(
  userRole: UserRole,
  userId: string,
  targetTeamId: string,
  userTeamId?: string
): boolean {
  // CEO는 모든 팀에 접근 가능
  if (userRole === 'CEO') {
    return true;
  }
  
  // 팀장은 자신의 팀에만 접근 가능
  if (userRole === 'TEAM_LEADER') {
    return targetTeamId === userTeamId;
  }
  
  // 팀원은 팀 정보에 접근할 수 없음
  return false;
}

/**
 * 사용자가 다른 사용자의 정보에 접근할 수 있는지 확인
 */
export function canAccessUser(
  userRole: UserRole,
  userId: string,
  targetUserId: string,
  targetUserTeamId?: string,
  userTeamId?: string
): boolean {
  // 자기 자신의 정보는 항상 접근 가능
  if (userId === targetUserId) {
    return true;
  }
  
  // CEO는 모든 사용자 정보에 접근 가능
  if (userRole === 'CEO') {
    return true;
  }
  
  // 팀장은 자신의 팀원 정보에 접근 가능
  if (userRole === 'TEAM_LEADER') {
    return targetUserTeamId === userTeamId;
  }
  
  return false;
}