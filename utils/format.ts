import { format, formatDistanceToNow, isToday, isYesterday } from 'date-fns';
import { ko } from 'date-fns/locale';

/**
 * 숫자를 한국 통화 형식으로 포맷팅
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
  }).format(amount);
}

/**
 * 숫자를 천 단위 콤마로 포맷팅
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('ko-KR').format(num);
}

/**
 * 전화번호 포맷팅
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 11) {
    return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  } else if (cleaned.length === 10) {
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
  }
  
  return phone;
}

/**
 * 날짜를 한국어 형식으로 포맷팅
 */
export function formatDate(date: Date, formatStr: string = 'yyyy-MM-dd'): string {
  return format(date, formatStr, { locale: ko });
}

/**
 * 상대적 시간 표시 (예: "2시간 전", "어제")
 */
export function formatRelativeTime(date: Date): string {
  if (isToday(date)) {
    return formatDistanceToNow(date, { addSuffix: true, locale: ko });
  } else if (isYesterday(date)) {
    return '어제';
  } else {
    return formatDate(date, 'MM월 dd일');
  }
}

/**
 * 백분율 포맷팅
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * 파일 크기 포맷팅
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * 계약 기간 포맷팅 (개월 → 년/개월)
 */
export function formatContractPeriod(months: number): string {
  if (months < 12) {
    return `${months}개월`;
  }
  
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  
  if (remainingMonths === 0) {
    return `${years}년`;
  }
  
  return `${years}년 ${remainingMonths}개월`;
}

/**
 * 주행거리 포맷팅
 */
export function formatMileage(km: number): string {
  if (km >= 10000) {
    return `${(km / 10000).toFixed(1)}만km`;
  }
  return `${formatNumber(km)}km`;
}