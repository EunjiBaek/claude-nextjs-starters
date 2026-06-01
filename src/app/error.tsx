'use client'

import { useEffect } from 'react'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="size-10 text-destructive" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">문제가 발생했습니다</h1>
        <p className="text-muted-foreground">
          예상치 못한 오류가 발생했습니다. 다시 시도해 주세요.
        </p>
        {error.digest && (
          <p className="text-xs text-muted-foreground">오류 ID: {error.digest}</p>
        )}
      </div>

      <Button onClick={reset}>
        <RotateCcw className="size-4" /> 다시 시도
      </Button>
    </div>
  )
}
