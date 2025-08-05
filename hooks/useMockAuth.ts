'use client';

import { useState, useEffect } from 'react';
import { User, UserRole } from '@/types';

// Mock 사용자 데이터
const mockUsers = [
  {
    id: 'ceo-001',
    email: 'ceo@test.com',
    name: 'CEO 관리자',
    role: 'CEO' as UserRole,
    teamId: '',
    teamName: '경영진',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'leader-001',
    email: 'leader@test.com',
    name: '영업팀장',
    role: 'TEAM_LEADER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: 'member-001',
    email: 'member@test.com',
    name: '영업사원',
    role: 'TEAM_MEMBER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export function useMockAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // localStorage에서 mock 사용자 정보 확인
    const mockUser = localStorage.getItem('mockUser');
    if (mockUser) {
      try {
        const userData = JSON.parse(mockUser);
        setUser(userData);
      } catch (error) {
        console.error('Mock user 데이터 파싱 에러:', error);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    
    // Mock 로그인 로직
    const mockUser = mockUsers.find(u => u.email === email);
    
    if (mockUser && password === 'test123!') {
      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setUser(mockUser);
      setLoading(false);
      return { success: true };
    } else {
      setLoading(false);
      return { 
        success: false, 
        error: '이메일 또는 비밀번호가 올바르지 않습니다.' 
      };
    }
  };

  const logout = async () => {
    localStorage.removeItem('mockUser');
    setUser(null);
  };

  const createUser = async (
    email: string, 
    password: string, 
    name: string, 
    role: UserRole,
    teamId?: string,
    teamName?: string
  ) => {
    // Mock 사용자 생성 (실제로는 아무것도 하지 않음)
    return { 
      success: true, 
      userId: `mock-${Date.now()}` 
    };
  };

  return {
    user,
    loading,
    login,
    logout,
    createUser,
  };
}