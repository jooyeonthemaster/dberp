# 자동차 리스/렌탈 DB 관리 시스템 ERP

자동차 리스/렌탈 업계를 위한 종합적인 고객 관리 및 매출 분석 시스템입니다.

## 🚀 주요 기능

### 🔐 역할 기반 권한 시스템
- **CEO / 최고관리자**: 전체 시스템 관리, 모든 데이터 접근
- **팀장**: 팀 관리, 팀 DB 분배, 팀 매출 관리
- **팀원 / 영업자**: 개인 DB 관리, 고객 상담, 계약 진행

### 👥 고객 DB 관리
- 고객 정보 등록 및 관리
- 상태별 분류 (대기, 가망건, 상담중, 계약중, 계약완료, 불량, 부재)
- 매체별 구분 (영상, 현대, 기타)
- 팀/개인별 DB 분배 시스템
- 불량 DB 일괄 수거 기능

### 💰 매출 관리
- 계약 정보 관리
- 실시간 매출 현황
- 팀별/개인별 매출 순위
- 월별/분기별/연별 통계
- 목표 대비 달성률 분석

### 📊 통계 및 분석
- 대시보드를 통한 핵심 지표 모니터링
- 매출 트렌드 분석
- 고객 상태별 통계
- 매체별 성과 분석

### 📅 일정 관리
- 고객 상담 일정 등록
- 계약 일정 관리
- 알림 기능
- 캘린더 뷰

### 🔔 알림 시스템
- DB 분배 알림
- 일정 알림
- 팀 공지사항
- 실시간 알림 센터

### 👨‍💼 사용자 관리
- 사용자 등록 및 역할 관리
- 팀 구성 및 관리
- 권한 설정

## 🛠 기술 스택

- **Frontend**: Next.js 15.4.5, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Backend**: Firebase (Firestore, Auth)
- **State Management**: Zustand
- **Form Management**: React Hook Form + Zod
- **Date Handling**: date-fns
- **Icons**: Lucide React
- **Charts**: Recharts

## 📁 프로젝트 구조

```
erp/
├── app/                    # Next.js App Router
│   ├── dashboard/         # 대시보드 페이지
│   ├── customers/         # 고객 관리 페이지
│   ├── sales/            # 매출 관리 페이지
│   ├── notifications/     # 알림 센터
│   ├── schedule/         # 일정 관리
│   ├── users/            # 사용자 관리
│   ├── login/            # 로그인 페이지
│   └── unauthorized/     # 권한 없음 페이지
├── components/           # 재사용 가능한 컴포넌트
│   ├── ui/              # shadcn/ui 컴포넌트
│   └── Layout/          # 레이아웃 컴포넌트
├── lib/                 # 라이브러리 설정
├── hooks/               # 커스텀 훅
├── stores/              # Zustand 스토어
├── types/               # TypeScript 타입 정의
├── utils/               # 유틸리티 함수
├── constants/           # 상수 정의
└── @env.txt            # 환경 변수 템플릿
```

## 🚀 개발 환경 설정

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
`@env.txt` 파일의 내용을 `.env.local` 파일에 복사하고 Firebase 설정값을 입력하세요.

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. 개발 서버 실행
```bash
npm run dev
```

## 🔐 테스트 계정

시스템 테스트를 위한 계정 정보:

| 역할 | 이메일 | 비밀번호 | 설명 |
|------|--------|----------|------|
| CEO | ceo@test.com | test123! | 전체 시스템 관리자 |
| 팀장 | leader@test.com | test123! | 영업팀장 |
| 팀원 | member@test.com | test123! | 영업사원 |

## 📋 주요 비즈니스 플로우

### 1. DB 관리 플로우
1. CEO가 신규 고객 DB 등록
2. 팀장에게 DB 분배
3. 팀장이 팀원에게 재분배
4. 팀원이 고객 상담 진행
5. 상태 업데이트 (대기 → 가망건 → 상담중 → 계약완료)

### 2. 매출 관리 플로우
1. 계약 체결 완료
2. 매출 정보 등록
3. 팀별/개인별 실적 집계
4. 순위 및 통계 생성

### 3. 권한 관리
- **CEO**: 모든 기능 접근 가능
- **팀장**: 자기 팀 관련 기능만 접근
- **팀원**: 개인 배정 DB만 접근

## 🏗 향후 개발 계획

- [ ] 실시간 채팅 시스템
- [ ] 모바일 앱 개발
- [ ] API 문서화
- [ ] 데이터 백업 시스템
- [ ] 고급 분석 대시보드
- [ ] 엑셀 가져오기/내보내기
- [ ] 이메일 알림 기능

## 📞 지원

개발 관련 문의: 개발팀
시스템 사용 문의: 시스템 관리자

---

© 2025 자동차 리스/렌탈 DB 관리 시스템. All rights reserved.