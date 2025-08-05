import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserRole } from '../types';

// 테스트 사용자 데이터
const testUsers = [
  {
    email: 'ceo@test.com',
    password: 'test123!',
    name: 'CEO 관리자',
    role: 'CEO' as UserRole,
    teamId: '',
    teamName: '경영진',
  },
  {
    email: 'leader@test.com',
    password: 'test123!',
    name: '영업팀장',
    role: 'TEAM_LEADER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
  },
  {
    email: 'member@test.com',
    password: 'test123!',
    name: '영업사원',
    role: 'TEAM_MEMBER' as UserRole,
    teamId: 'team-001',
    teamName: '영업 1팀',
  },
];

export async function initTestUsers() {
  if (!auth || !db) {
    throw new Error('Firebase가 초기화되지 않았습니다.');
  }
  
  console.log('테스트 사용자 계정 생성 시작...');
  
  for (const userData of testUsers) {
    try {
      // Firebase Auth에 사용자 생성
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const firebaseUser = userCredential.user;
      
      // Firestore에 사용자 프로필 저장
      const userDoc = {
        name: userData.name,
        email: userData.email,
        role: userData.role,
        teamId: userData.teamId,
        teamName: userData.teamName,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      
      await setDoc(doc(db, 'users', firebaseUser.uid), userDoc);
      
      console.log(`✅ ${userData.name} (${userData.email}) 계정 생성 완료`);
      
    } catch (error: unknown) {
      const firebaseError = error as { code?: string; message?: string };
      if (firebaseError.code === 'auth/email-already-in-use') {
        console.log(`ℹ️  ${userData.email} 계정이 이미 존재합니다.`);
      } else {
        console.error(`❌ ${userData.email} 계정 생성 실패:`, firebaseError.message || 'Unknown error');
      }
    }
  }
  
  console.log('테스트 사용자 계정 생성 완료!');
}

// 브라우저 환경에서 직접 실행 가능하도록
if (typeof window !== 'undefined') {
  (window as unknown as { initTestUsers: typeof initTestUsers }).initTestUsers = initTestUsers;
}