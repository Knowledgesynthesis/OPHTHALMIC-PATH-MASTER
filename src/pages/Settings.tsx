import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/store/theme'
import { Sun, Moon, Info, AlertTriangle } from 'lucide-react'

export function Settings() {
  const { theme, setTheme } = useThemeStore()

  return (
    <ModulePage
      title="Settings"
      description="App preferences and information"
    >
      <div className="grid gap-6 pb-20 lg:pb-8">
        <Section title="Appearance">
          <div className="space-y-4">
            <p className="text-sm text-[var(--color-muted-foreground)]">
              Choose your preferred color theme for the app.
            </p>
            <div className="flex gap-4">
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                onClick={() => setTheme('dark')}
                className="flex-1"
              >
                <Moon className="h-4 w-4 mr-2" />
                Dark Mode
              </Button>
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                onClick={() => setTheme('light')}
                className="flex-1"
              >
                <Sun className="h-4 w-4 mr-2" />
                Light Mode
              </Button>
            </div>
          </div>
        </Section>

        <Section title="About the App">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[var(--color-primary)]/10">
                  <Info className="h-5 w-5 text-[var(--color-primary)]" />
                </div>
                <div>
                  <CardTitle>Ophthalmic Path Master</CardTitle>
                  <CardDescription>Version 1.0.0</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-[var(--color-muted-foreground)]">
                Ophthalmic Path Master is a comprehensive educational platform designed for pathology
                residents, fellows, and practicing pathologists who want to learn or review ophthalmic
                pathology concepts.
              </p>

              <div className="space-y-2">
                <h4 className="font-medium">Features:</h4>
                <ul className="list-disc list-inside text-sm text-[var(--color-muted-foreground)] space-y-1">
                  <li>Complete ophthalmic pathology curriculum</li>
                  <li>Normal ocular anatomy and histology</li>
                  <li>Pathology of all ocular structures</li>
                  <li>Pediatric ophthalmic pathology</li>
                  <li>IHC and molecular concepts</li>
                  <li>Integrated synthetic case studies</li>
                  <li>Pattern-based assessment questions</li>
                  <li>Pitfalls and dangerous mimics</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Technical Details:</h4>
                <ul className="list-disc list-inside text-sm text-[var(--color-muted-foreground)] space-y-1">
                  <li>Mobile-first, responsive design</li>
                  <li>Dark mode optimized for low-light studying</li>
                  <li>Offline-ready (Progressive Web App)</li>
                  <li>WCAG 2.2 AA accessibility compliant</li>
                  <li>Colorblind-friendly diagrams</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Educational Philosophy:</h4>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  This app emphasizes pattern recognition and conceptual understanding rather than
                  memorization. All content uses synthetic diagrammatic representations to teach
                  pathological patterns without relying on actual patient images.
                </p>
              </div>
            </CardContent>
          </Card>
        </Section>

        <Section title="Disclaimers">
          <Card className="border-amber-500/50 bg-amber-500/5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                </div>
                <CardTitle className="text-amber-500">Important Notices</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">Educational Use Only</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    This application is designed exclusively for educational purposes. It is intended
                    to help learners understand ophthalmic pathology concepts and patterns. This tool
                    should never be used as a substitute for professional medical judgment, diagnosis,
                    or patient care.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">No Clinical Recommendations</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    This application does not provide clinical recommendations, treatment guidelines,
                    or diagnostic advice. All clinical decisions should be made by qualified healthcare
                    professionals based on individual patient circumstances.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">Synthetic Content</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    All images, diagrams, and case descriptions in this application are synthetic and
                    created for educational purposes. No real patient images or protected health
                    information (PHI) are included in this application.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">No Tracking or Data Collection</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    This application does not track user progress, collect personal data, or store
                    any information about your usage. All quiz results and interactions are
                    session-based and are not persisted.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">Content Accuracy</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    While every effort has been made to ensure the accuracy of the educational content,
                    the field of pathology is constantly evolving. Users should verify information with
                    current authoritative sources and their own institution's practices.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)]">
                  <h4 className="font-semibold mb-1">Not for Patient Diagnosis</h4>
                  <p className="text-[var(--color-muted-foreground)]">
                    This application is not intended to be used for diagnosing actual patient specimens
                    or making clinical decisions. Always follow established protocols and consult with
                    qualified colleagues when evaluating patient specimens.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>
      </div>
    </ModulePage>
  )
}
