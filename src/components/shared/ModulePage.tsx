import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ModulePageProps {
  title: string
  description?: string
  children: ReactNode
}

export function ModulePage({ title, description, children }: ModulePageProps) {
  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
          {description && (
            <p className="text-[var(--color-muted-foreground)] mt-1">{description}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  )
}
