import { ArrowRight, Terminal } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section id="start" className="px-4 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">지금 바로 시작하세요</h2>
        <p className="mt-4 text-muted-foreground">
          이 스타터킷을 클론하고 바로 개발을 시작하세요. 설정은 이미 완료되어 있습니다.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-border bg-muted px-4 py-3 font-mono text-sm">
            <Terminal className="size-4 shrink-0 text-muted-foreground" />
            <code className="text-foreground">npx create-next-app -e [repo-url]</code>
          </div>

          <Button size="lg">
            문서 보기 <ArrowRight className="size-4" />
          </Button>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Next.js 15 · TypeScript · Tailwind v4 · ShadcnUI · lucide-react · usehooks-ts
        </p>
      </div>
    </section>
  )
}
