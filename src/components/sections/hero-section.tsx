import Link from 'next/link'
import { ArrowRight, GitBranch } from 'lucide-react'
import { Button } from '@/components/ui/button'

const BADGES = [
  'Next.js 15',
  'TypeScript',
  'Tailwind v4',
  'ShadcnUI',
  'lucide-react',
  'usehooks-ts',
]

export function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-8 px-4 py-24 text-center">
      <div className="flex flex-wrap justify-center gap-2">
        {BADGES.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            {badge}
          </span>
        ))}
      </div>

      <div className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          모던 웹 개발을 위한{' '}
          <span className="text-primary">스타터킷</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Next.js 15 App Router, TypeScript, Tailwind v4, ShadcnUI로 구성된
          프로덕션 레디 스타터킷. 설정 없이 바로 개발을 시작하세요.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="#start">
            시작하기 <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link
            href="https://github.com/anthropics/claude-code"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitBranch className="size-4" /> GitHub
          </Link>
        </Button>
      </div>
    </section>
  )
}
