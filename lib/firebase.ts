import { initializeApp, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

// 환경 변수 검증
const requiredEnvVars = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// 환경 변수 누락 체크
const missingVars = Object.entries(requiredEnvVars).filter(([key, value]) => !value);
if (missingVars.length > 0) {
  console.error('누락된 Firebase 환경 변수:', missingVars.map(([key]) => `NEXT_PUBLIC_FIREBASE_${key.toUpperCase()}`));
  
  // 개발 환경에서는 더미 값으로 초기화 (에러 방지)
  if (process.env.NODE_ENV === 'development') {
    console.warn('개발 환경에서 Firebase 초기화를 건너뜁니다. .env.local 파일을 확인해주세요.');
  }
}

const firebaseConfig = requiredEnvVars;

// Firebase 앱 초기화 (환경 변수가 있을 때만)
let app: FirebaseApp | null = null;
try {
  if (requiredEnvVars.apiKey && requiredEnvVars.projectId) {
    app = initializeApp(firebaseConfig);
    console.log('Firebase 초기화 완료');
  } else {
    console.warn('Firebase 환경 변수가 설정되지 않았습니다.');
  }
} catch (error) {
  console.error('Firebase 초기화 실패:', error);
}

// Firebase 서비스 초기화 (app이 있을 때만)
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;
export const storage = app ? getStorage(app) : null;

// Analytics는 클라이언트 사이드에서만 초기화
export const analytics = (typeof window !== 'undefined' && app) ? getAnalytics(app) : null;

export default app;