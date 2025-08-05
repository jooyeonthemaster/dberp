'use client';

import { useEffect, useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User, UserRole } from '@/types';
import { useAuthStore } from '@/stores/authStore';

export function useAuth() {
  const { user, loading, setUser, setLoading } = useAuthStore();
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    if (!auth || !db) {
      console.warn('Firebase가 초기화되지 않았습니다.');
      setLoading(false);
      setInitializing(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser && db) {
        try {
          // Firestore에서 사용자 정보 가져오기
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            const user: User = {
              id: firebaseUser.uid,
              email: firebaseUser.email!,
              name: userData.name,
              role: userData.role,
              teamId: userData.teamId,
              teamName: userData.teamName,
              createdAt: userData.createdAt?.toDate() || new Date(),
              updatedAt: userData.updatedAt?.toDate() || new Date(),
            };
            setUser(user);
          } else {
            // 사용자 문서가 없으면 로그아웃
            if (auth) {
              await signOut(auth);
            }
            setUser(null);
          }
        } catch (error) {
          console.error('사용자 정보 로딩 에러:', error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
      setInitializing(false);
    });

    return unsubscribe;
  }, [setUser, setLoading]);

  const login = async (email: string, password: string) => {
    if (!auth) {
      return { 
        success: false, 
        error: 'Firebase가 초기화되지 않았습니다. .env.local 파일을 확인해주세요.' 
      };
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error: unknown) {
      setLoading(false);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : '로그인에 실패했습니다.' 
      };
    }
  };

  const logout = async () => {
    if (!auth) {
      setUser(null);
      return;
    }
    
    try {
      if (auth) {
        await signOut(auth);
      }
      setUser(null);
    } catch (error: unknown) {
      console.error('로그아웃 오류:', error instanceof Error ? error.message : error);
    }
  };

  const createUser = async (
    email: string, 
    password: string, 
    name: string, 
    role: UserRole,
    teamId?: string,
    teamName?: string
  ) => {
    if (!auth || !db) {
      return { 
        success: false, 
        error: 'Firebase가 초기화되지 않았습니다.' 
      };
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Firestore에 사용자 정보 저장
      const userData = {
        name,
        email,
        role,
        teamId,
        teamName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), userData);
      
      return { success: true, userId: firebaseUser.uid };
    } catch (error: unknown) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : '사용자 생성에 실패했습니다.' 
      };
    }
  };

  return {
    user,
    loading: loading || initializing,
    login,
    logout,
    createUser,
  };
}