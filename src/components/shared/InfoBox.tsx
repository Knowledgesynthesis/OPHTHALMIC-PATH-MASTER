import { ReactNode } from 'react'
import { AlertTriangle, Info, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

interface InfoBoxProps {
  type: 'info' | 'warning' | 'tip'
  title?: string
  children: ReactNode
}

export function InfoBox({ type, title, children }: InfoBoxProps) {
  const icons = {
    info: Info,
    warning: AlertTriangle,
    tip: Lightbulb,
  }

  const styles = {
    info: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
    warning: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
    tip: 'border-green-500/50 bg-green-500/10 text-green-400',
  }

  const Icon = icons[type]

  return (
    <div className={cn('rounded-lg border p-4', styles[type])}>
      <div className="flex items-start gap-3">
        <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
        <div>
          {title && <p className="font-semibold mb-1">{title}</p>}
          <div className="text-sm text-[var(--color-foreground)]/90">{children}</div>
        </div>
      </div>
    </div>
  )
}
