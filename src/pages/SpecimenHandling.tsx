import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { InfoBox } from '@/components/shared/InfoBox'

export function SpecimenHandling() {
  return (
    <ModulePage
      title="Specimen Handling & Orientation"
      description="Globe processing and sectioning techniques"
    >
      <div className="grid gap-6">
        <Section title="Globe Orientation">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              Proper orientation of enucleated eyes is critical for accurate pathological assessment and correlation with clinical findings.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Key Landmarks">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Long posterior ciliary arteries (3 & 9 o'clock)</li>
                  <li>Short posterior ciliary arteries</li>
                  <li>Optic nerve position</li>
                  <li>Superior oblique insertion</li>
                  <li>Inferior oblique insertion</li>
                  <li>Vortex veins (4 quadrants)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Orientation Steps">
                <ol className="list-decimal list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Identify optic nerve (posterior)</li>
                  <li>Locate long posterior ciliary arteries</li>
                  <li>Determine horizontal meridian</li>
                  <li>Identify superior (SO insertion)</li>
                  <li>Mark specimen before sectioning</li>
                </ol>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Sectioning Methods">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Pupil-Optic Nerve (P-O)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common method</li>
                  <li>Horizontal section through pupil to ON</li>
                  <li>Shows macula and disc</li>
                  <li>Good for tumors, trauma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Vertical Section">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Superior to inferior</li>
                  <li>Good for superior/inferior lesions</li>
                  <li>May miss macula</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Calottes Method">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Transverse slices</li>
                  <li>Multiple sections possible</li>
                  <li>Good for diffuse lesions</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Fixation">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Standard Fixation">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>10% neutral buffered formalin</li>
                  <li>Minimum 24-48 hours for globes</li>
                  <li>Inject fixative through sclera if large</li>
                  <li>Window technique for faster fixation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Special Fixatives">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Glutaraldehyde (EM)</li>
                  <li>Bouin's (retina detail)</li>
                  <li>Zenker's (retinoblastoma)</li>
                  <li>Fresh tissue (molecular studies)</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Artifact Alert">
              Retinal detachment can be an artifact of fixation or processing. Artifactual detachment typically shows smooth separation without subretinal exudate or pigment changes.
            </InfoBox>
          </div>
        </Section>

        <Section title="Common Artifacts">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Retinal Detachment">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Artifactual separation during processing. Look for smooth edges and absence of subretinal material.
                </p>
              </DiagramCard>
              <DiagramCard title="Corneal Folds">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Processing artifact in cornea. May mimic Descemet's membrane breaks.
                </p>
              </DiagramCard>
              <DiagramCard title="Lens Changes">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Morgagnian globules and artifactual vacuoles from processing.
                </p>
              </DiagramCard>
              <DiagramCard title="RPE Disruption">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Separation of RPE from Bruch's membrane - common artifact.
                </p>
              </DiagramCard>
              <DiagramCard title="Vitreous Collapse">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Normal processing artifact. Vitreous rarely preserved intact.
                </p>
              </DiagramCard>
              <DiagramCard title="Crush Artifact">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  From handling. May obscure cellular detail at margins.
                </p>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Gross Examination">
          <div className="space-y-4">
            <DiagramCard title="Systematic Approach">
              <ol className="list-decimal list-inside space-y-2 text-sm text-[var(--color-muted-foreground)]">
                <li><strong>External examination:</strong> Measure globe dimensions (normal ~24mm AP), note any external lesions</li>
                <li><strong>Cornea:</strong> Assess clarity, note any opacities or vascularization</li>
                <li><strong>Anterior segment:</strong> Examine through cornea if clear - iris, pupil, anterior chamber</li>
                <li><strong>Sclera:</strong> Note color, thickness, any nodules or thinning</li>
                <li><strong>Optic nerve:</strong> Length, diameter, any abnormalities</li>
                <li><strong>Transillumination:</strong> Useful for detecting intraocular masses (block light)</li>
                <li><strong>Sectioning:</strong> Open after adequate fixation using appropriate method</li>
                <li><strong>Internal exam:</strong> Systematic evaluation of all structures</li>
              </ol>
            </DiagramCard>
            <InfoBox type="tip" title="Photography">
              Always photograph the globe externally and after sectioning. Document any lesions with rulers for scale. These images are invaluable for clinicopathological correlation.
            </InfoBox>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
