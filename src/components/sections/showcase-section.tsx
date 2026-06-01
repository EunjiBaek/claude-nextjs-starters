import type { ReactNode } from 'react'
import type { VariantProps } from 'class-variance-authority'
import { Trash2, Star, LogIn, ExternalLink } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { SectionHeader } from '@/components/shared/section-header'

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>

const BUTTON_VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: 'default', label: 'Default' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'outline', label: 'Outline' },
  { variant: 'ghost', label: 'Ghost' },
  { variant: 'destructive', label: 'Destructive' },
  { variant: 'link', label: 'Link' },
]

const BUTTON_SIZES: { size: ButtonSize; label: string }[] = [
  { size: 'lg', label: 'Large (lg)' },
  { size: 'default', label: 'Default' },
  { size: 'sm', label: 'Small (sm)' },
  { size: 'xs', label: 'Extra Small (xs)' },
]

function ShowcaseCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <h3 className="mb-5 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
        {title}
      </h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function ShowcaseSection() {
  return (
    <section id="components" className="bg-muted/30 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          title="컴포넌트 쇼케이스"
          description="ShadcnUI Button 컴포넌트의 다양한 Variant와 Size"
        />

        <div className="flex flex-col gap-8">
          <ShowcaseCard title="Variants">
            {BUTTON_VARIANTS.map(({ variant, label }) => (
              <Button key={variant} variant={variant}>
                {label}
              </Button>
            ))}
          </ShowcaseCard>

          <ShowcaseCard title="Sizes">
            {BUTTON_SIZES.map(({ size, label }) => (
              <Button key={size} size={size}>
                {label}
              </Button>
            ))}
          </ShowcaseCard>

          <ShowcaseCard title="With Icons (lucide-react)">
            <Button>
              <LogIn className="size-4" /> 로그인
            </Button>
            <Button variant="secondary">
              <Star className="size-4" /> 즐겨찾기
            </Button>
            <Button variant="outline">
              <ExternalLink className="size-4" /> 열기
            </Button>
            <Button variant="destructive">
              <Trash2 className="size-4" /> 삭제
            </Button>
            <Button variant="ghost" size="icon" aria-label="즐겨찾기">
              <Star className="size-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="삭제">
              <Trash2 className="size-4" />
            </Button>
          </ShowcaseCard>
        </div>
      </div>
    </section>
  )
}
