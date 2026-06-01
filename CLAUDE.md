@agents/AGENTS.md

# 프로젝트 개요

Next.js 15 App Router 기반 랜딩 페이지 스타터킷.

## 기술 스택

- **Next.js 15** - App Router, Turbopack
- **TypeScript 5** - strict 모드
- **Tailwind CSS v4** - CSS-first 설정 방식
- **ShadcnUI** - radix-nova 스타일, `src/components/ui/`
- **lucide-react** - 아이콘
- **usehooks-ts** - 유틸리티 훅

## 디렉토리 구조

```
src/
├── app/              # App Router 페이지 (layout, page, error, not-found)
├── components/
│   ├── layout/       # Header, Footer
│   ├── providers/    # ThemeProvider
│   ├── sections/     # 랜딩 페이지 섹션 (Hero, Features, Showcase, CTA)
│   ├── shared/       # 공용 컴포넌트 (BrandLogo, SectionHeader, ThemeToggle)
│   └── ui/           # ShadcnUI 컴포넌트
└── lib/utils.ts      # cn() 유틸리티
```

경로 별칭: `@/` → `src/`

## 개발 명령어

```bash
npm run dev    # Turbopack 개발 서버
npm run build  # Turbopack 프로덕션 빌드
npm run lint   # ESLint
```

## ⚠️ 중요 규칙

### Tailwind CSS v4

- `tailwind.config.ts` 파일 **없음** → CSS-first 방식
- 테마 설정은 `src/app/globals.css` 내 `@theme` 블록에서 관리
- v3 방식의 `tailwind.config.ts` 생성 또는 수정 금지

### 테마 시스템 (커스텀 구현)

- `next-themes` 라이브러리 **미사용**
- 직접 구현된 ThemeProvider: `src/components/providers/theme-provider.tsx`
- `useLocalStorage` (usehooks-ts) + HTML 루트 클래스 토글 방식 (`light` / `dark`)
- `useTheme()` import 경로: `@/components/providers/theme-provider`

### ShadcnUI 컴포넌트 추가

```bash
npx shadcn@latest add [component-name]
```

- 스타일: **radix-nova** (default / new-york 아님)
- 컴포넌트 생성 위치: `src/components/ui/`

### Server vs Client Components

- App Router 기본값: **Server Component**
- `'use client'` 필요 조건: `useState`, 이벤트 핸들러, 브라우저 API, 커스텀 훅 사용 시
- 현재 클라이언트 컴포넌트: `Header`, `ThemeProvider`, `ThemeToggle`

### 유틸리티 훅

- 커스텀 훅 작성 전 `usehooks-ts` 먼저 확인 (이미 의존성에 포함)
