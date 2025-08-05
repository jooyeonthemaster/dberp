/**
 * Firestore 데이터베이스 스키마 정의
 * 
 * 컬렉션 구조:
 * - users: 사용자 정보
 * - teams: 팀 정보
 * - customers: 고객 DB
 * - contracts: 계약 정보
 * - sales: 매출 데이터
 * - notifications: 알림
 * - settings: 시스템 설정
 */

import { 
  collection, 
  doc, 
  addDoc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  writeBatch,
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// Firestore 인스턴스 (null이 아님을 보장)
const firestore = db!;
import { 
  User, 
  Customer, 
  Contract, 
  Sales, 
  Notification, 
  UserRole 
} from '@/types';

// ======================
// Collections
// ======================
export const usersCollection = collection(firestore, 'users');
export const teamsCollection = collection(firestore, 'teams');
export const customersCollection = collection(firestore, 'customers');
export const contractsCollection = collection(firestore, 'contracts');
export const salesCollection = collection(firestore, 'sales');
export const notificationsCollection = collection(firestore, 'notifications');
export const settingsCollection = collection(firestore, 'settings');

// ======================
// 사용자 관리
// ======================

export const createUser = async (userId: string, userData: {
  name: string;
  email: string;
  role: UserRole;
  teamId?: string;
  teamName?: string;
  isActive?: boolean;
}) => {
  const docData = {
    ...userData,
    isActive: userData.isActive ?? true,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  
  await setDoc(doc(usersCollection, userId), docData);
  return userId;
};

export const getUser = async (userId: string) => {
  const userDoc = await getDoc(doc(usersCollection, userId));
  return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
};

export const updateUser = async (userId: string, userData: Partial<User>) => {
  await updateDoc(doc(usersCollection, userId), {
    ...userData,
    updatedAt: Timestamp.now(),
  });
};

export const getUsersByTeam = async (teamId: string) => {
  const q = query(usersCollection, where('teamId', '==', teamId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// ======================
// 팀 관리
// ======================


export const createTeam = async (teamData: {
  name: string;
  leaderId: string;
  leaderName: string;
  description?: string;
}) => {
  const docData = {
    ...teamData,
    memberCount: 0,
    isActive: true,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  
  const docRef = await addDoc(teamsCollection, docData);
  return docRef.id;
};

export const getTeams = async () => {
  const snapshot = await getDocs(teamsCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// ======================
// 고객 DB 관리
// ======================


export const createCustomer = async (customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
  const docData = {
    ...customerData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  
  const docRef = await addDoc(customersCollection, docData);
  return docRef.id;
};

export const getCustomers = async (filters?: {
  assignedTo?: string;
  teamId?: string;
  status?: string;
  media?: string;
}) => {
  let q = query(customersCollection, orderBy('createdAt', 'desc'));
  
  if (filters?.assignedTo) {
    q = query(q, where('assignedTo', '==', filters.assignedTo));
  }
  
  if (filters?.teamId) {
    q = query(q, where('teamId', '==', filters.teamId));
  }
  
  if (filters?.status) {
    q = query(q, where('status', '==', filters.status));
  }
  
  if (filters?.media) {
    q = query(q, where('media', '==', filters.media));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  }));
};

export const updateCustomer = async (customerId: string, customerData: Partial<Customer>) => {
  await updateDoc(doc(customersCollection, customerId), {
    ...customerData,
    updatedAt: Timestamp.now(),
  });
};

export const deleteCustomer = async (customerId: string) => {
  await deleteDoc(doc(customersCollection, customerId));
};

// ======================
// 계약 관리
// ======================


export const createContract = async (contractData: Omit<Contract, 'id' | 'createdAt' | 'updatedAt'>) => {
  const docData = {
    ...contractData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  
  const docRef = await addDoc(contractsCollection, docData);
  return docRef.id;
};

export const getContracts = async (filters?: {
  customerId?: string;
  assignedTo?: string;
  teamId?: string;
}) => {
  let q = query(contractsCollection, orderBy('contractDate', 'desc'));
  
  if (filters?.customerId) {
    q = query(q, where('customerId', '==', filters.customerId));
  }
  
  if (filters?.assignedTo) {
    q = query(q, where('assignedTo', '==', filters.assignedTo));
  }
  
  if (filters?.teamId) {
    q = query(q, where('teamId', '==', filters.teamId));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    contractDate: doc.data().contractDate?.toDate(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  }));
};

// ======================
// 매출 관리
// ======================


export const createSales = async (salesData: Omit<Sales, 'id' | 'createdAt' | 'updatedAt'>) => {
  const docData = {
    ...salesData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  };
  
  const docRef = await addDoc(salesCollection, docData);
  return docRef.id;
};

export const getSales = async (filters?: {
  assignedTo?: string;
  teamId?: string;
  startDate?: Date;
  endDate?: Date;
}) => {
  let q = query(salesCollection, orderBy('contractDate', 'desc'));
  
  if (filters?.assignedTo) {
    q = query(q, where('assignedTo', '==', filters.assignedTo));
  }
  
  if (filters?.teamId) {
    q = query(q, where('teamId', '==', filters.teamId));
  }
  
  // 날짜 필터링은 클라이언트 사이드에서 처리 (복합 쿼리 제한으로 인해)
  
  const snapshot = await getDocs(q);
  let results = snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    contractDate: doc.data().contractDate?.toDate(),
    createdAt: doc.data().createdAt?.toDate(),
    updatedAt: doc.data().updatedAt?.toDate(),
  }));
  
  // 클라이언트 사이드 날짜 필터링
  if (filters?.startDate || filters?.endDate) {
    results = results.filter(sale => {
      const contractDate = sale.contractDate;
      if (!contractDate) return false;
      
      if (filters.startDate && contractDate < filters.startDate) return false;
      if (filters.endDate && contractDate > filters.endDate) return false;
      
      return true;
    });
  }
  
  return results;
};

// ======================
// 알림 관리
// ======================


export const createNotification = async (notificationData: Omit<Notification, 'id' | 'createdAt'>) => {
  const docData = {
    ...notificationData,
    createdAt: Timestamp.now(),
  };
  
  const docRef = await addDoc(notificationsCollection, docData);
  return docRef.id;
};

export const getNotifications = async (userId: string, unreadOnly = false) => {
  let q = query(
    notificationsCollection, 
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  
  if (unreadOnly) {
    q = query(q, where('isRead', '==', false));
  }
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data(),
    createdAt: doc.data().createdAt?.toDate(),
  }));
};

export const markNotificationAsRead = async (notificationId: string) => {
  await updateDoc(doc(notificationsCollection, notificationId), {
    isRead: true,
    readAt: Timestamp.now(),
  });
};

// ======================
// 시스템 설정
// ======================


export const getSystemSettings = async () => {
  const docSnapshot = await getDoc(doc(settingsCollection, 'system'));
  return docSnapshot.exists() ? docSnapshot.data() : null;
};

export const updateSystemSettings = async (settings: Record<string, unknown>) => {
  await setDoc(doc(settingsCollection, 'system'), {
    ...settings,
    updatedAt: Timestamp.now(),
  }, { merge: true });
};

// ======================
// DB 분배 관리
// ======================
export const assignCustomersToUser = async (
  customerIds: string[], 
  userId: string, 
  userName: string,
  teamId: string,
  teamName: string
) => {
  const batch = writeBatch(firestore);
  
  // 각 고객의 담당자 업데이트
  customerIds.forEach(customerId => {
    const customerRef = doc(customersCollection, customerId);
    batch.update(customerRef, {
      assignedTo: userId,
      assignedToName: userName,
      teamId,
      teamName,
      assignedAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
  });
  
  // 알림 생성
  const notificationRef = doc(notificationsCollection);
  batch.set(notificationRef, {
    userId,
    type: 'DB_ASSIGNED',
    title: 'DB 분배 알림',
    message: `${customerIds.length}건의 고객 DB가 배정되었습니다.`,
    isRead: false,
    createdAt: Timestamp.now(),
  });
  
  await batch.commit();
};