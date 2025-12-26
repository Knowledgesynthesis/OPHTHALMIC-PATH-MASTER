import { cn } from '@/lib/utils'

interface Layer {
  name: string
  color: string
  description?: string
}

interface LayerDiagramProps {
  layers: Layer[]
  title?: string
}

export function LayerDiagram({ layers, title }: LayerDiagramProps) {
  return (
    <div className="space-y-2">
      {title && <p className="text-sm font-medium text-[var(--color-muted-foreground)] mb-3">{title}</p>}
      <div className="space-y-1">
        {layers.map((layer, index) => (
          <div
            key={index}
            className={cn(
              'flex items-center gap-3 p-3 rounded-md border border-[var(--color-border)]',
              'transition-colors hover:border-[var(--color-primary)]'
            )}
          >
            <div
              className="w-4 h-4 rounded flex-shrink-0"
              style={{ backgroundColor: layer.color }}
            />
            <div className="flex-1">
              <p className="font-medium text-sm">{layer.name}</p>
              {layer.description && (
                <p className="text-xs text-[var(--color-muted-foreground)]">{layer.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
