interface Pattern {
  name: string
  features: string[]
  significance?: string
}

interface PatternTableProps {
  patterns: Pattern[]
  title?: string
}

export function PatternTable({ patterns, title }: PatternTableProps) {
  return (
    <div className="space-y-3">
      {title && <p className="text-sm font-medium text-[var(--color-muted-foreground)]">{title}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)]">
              <th className="text-left py-2 px-3 font-medium">Pattern</th>
              <th className="text-left py-2 px-3 font-medium">Key Features</th>
              <th className="text-left py-2 px-3 font-medium">Significance</th>
            </tr>
          </thead>
          <tbody>
            {patterns.map((pattern, index) => (
              <tr key={index} className="border-b border-[var(--color-border)] last:border-0">
                <td className="py-2 px-3 font-medium text-[var(--color-primary)]">{pattern.name}</td>
                <td className="py-2 px-3">
                  <ul className="list-disc list-inside space-y-0.5">
                    {pattern.features.map((feature, i) => (
                      <li key={i} className="text-[var(--color-muted-foreground)]">{feature}</li>
                    ))}
                  </ul>
                </td>
                <td className="py-2 px-3 text-[var(--color-muted-foreground)]">{pattern.significance || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
