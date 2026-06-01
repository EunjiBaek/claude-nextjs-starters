import { Globe, Code2, Palette, LayoutGrid, Zap, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionHeader } from '@/components/shared/section-header'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: Globe,
    title: 'Next.js 15',
    description:
      'App Router, 서버 컴포넌트, Turbopack을 포함한 최신 Next.js 15로 구성되었습니다.',
  },
  {
    icon: Code2,
    title: 'TypeScript',
    description:
      '타입 안전성으로 런타임 오류를 줄이고 IDE 자동완성의 도움을 받으세요.',
  },
  {
    icon: Palette,
    title: 'Tailwind v4',
    description:
      '@theme inline 기반의 최신 Tailwind v4로 빠르고 일관된 UI를 구현합니다.',
  },
  {
    icon: LayoutGrid,
    title: 'ShadcnUI',
    description:
      'radix-nova 스타일의 Radix UI 기반 컴포넌트. 다크모드와 접근성을 기본 지원합니다.',
  },
  {
    icon: Zap,
    title: 'lucide-react',
    description:
      '1,000개 이상의 일관된 아이콘 세트. Tree-shakable로 번들 크기에 영향이 없습니다.',
  },
  {
    icon: Cpu,
    title: 'usehooks-ts',
    description:
      'TypeScript-first 커스텀 훅 모음. useLocalStorage, useMediaQuery 등을 제공합니다.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          title="기술 스택"
          description="검증된 최신 기술로 구성된 프로덕션 레디 환경"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:bg-muted/50"
              >
                <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
