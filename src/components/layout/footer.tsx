import { BrandLogo } from '@/components/shared/brand-logo'

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
          <BrandLogo />
          <span>· Next.js 15 스타터킷</span>
        </div>
        <p>Built with Next.js 15 · TypeScript · Tailwind v4 · ShadcnUI</p>
      </div>
    </footer>
  )
}
