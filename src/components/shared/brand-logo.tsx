import { Zap } from 'lucide-react'

export function BrandLogo() {
  return (
    <div className="flex items-center gap-2 font-semibold text-foreground">
      <Zap className="size-5" />
      <span>Next Starter</span>
    </div>
  )
}
