# React + TypeScript + Vite

# React Router + Role-Based Access Control (RBAC) Sample

이 프로젝트는 **React Router v6**와 **React Query**, **역할 기반 접근 제어(Role-Based Access Control)**를 적용한 샘플입니다. 인증 및 권한 분기 처리, 레이아웃 구조화, 재사용 가능한 Flex 유틸 컴포넌트를 포함하고 있습니다.

---

## 📌 주요 기능

- ✅ 로그인 여부 확인 (`ProtectedRoute`)
- ✅ 역할(Role)에 따라 접근 제어 (`RoleRoute`)
- ✅ `react-query` 기반 사용자 정보 로딩
- ✅ Tailwind CSS 유틸리티 추상화 (`Horizontal`, `Vertical`, `Heading`)
- ✅ 중첩 라우팅 기반 레이아웃 구조

---

## 🛠️ 기술 스택

- React 18+
- React Router v6
- React Query (@tanstack/react-query)
- TypeScript
- Tailwind CSS

---

## 🧱 폴더 구조
```
src/
├── app/
│   └── layout/
│   │   └── ui/
│   │       └── MainLayout.tsx      # 공통 레이아웃 컴포넌트
│   └── route/
│       └── model/
│       │   ├── ProtectedRoute.tsx         # 로그인 여부 확인
│       │   ├── RoleRoute.tsx              # Role 기반 접근 제어
│       └── index.ts                   
├── features/
│   └── user/
│       ├── api/
│       │   └── check-user-api.ts   # 사용자 정보 fetch API (react-query용)
│       ├── model/
│       │   └── useCheckUser.ts     # 사용자 인증 상태 및 Role 확인 훅
│       └── index.ts                # 훅 export 정리
├── pages/
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   ├── admin/
│   │   └── AdminPage.tsx
│   ├── manager/
│   │   └── ManagerPage.tsx
│   ├── user/
│   │   └── UserPage.tsx
│   └── auth/
│       ├── LoginPage.tsx
│       └── SignUpPage.tsx
└── shared/
    ├── model/ 
    │    └── constants.ts               # ROUTES_URL 등 전역 경로 상수 정의
    └── ui/
        ├── Heading.tsx                # HEADING_LEVEL_MAP 기반 텍스트 컴포넌트
        ├── Horizontal.tsx             # flex-row 추상화
        └── Vertical.tsx               # flex-col 추상화
```

