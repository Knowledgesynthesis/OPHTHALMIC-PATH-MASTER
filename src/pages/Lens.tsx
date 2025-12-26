import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const cataractPatterns = [
  {
    name: 'Nuclear Sclerosis',
    features: ['Central lens hardening', 'Yellow-brown discoloration', 'Myopic shift'],
    significance: 'Most common age-related cataract',
  },
  {
    name: 'Cortical',
    features: ['Spoke-like opacities', 'Peripheral wedge-shaped', 'Cortex hydration'],
    significance: 'Associated with diabetes, UV exposure',
  },
  {
    name: 'Posterior Subcapsular',
    features: ['Posterior capsule opacification', 'Plaque-like', 'Central axis location'],
    significance: 'Steroids, diabetes, radiation, uveitis',
  },
  {
    name: 'Morgagnian',
    features: ['Liquefied cortex', 'Dense nucleus sinks', 'Hypermature stage'],
    significance: 'Risk of phacolytic glaucoma',
  },
]

export function Lens() {
  return (
    <ModulePage
      title="Lens Pathology"
      description="Cataracts and lens-associated conditions"
    >
      <div className="grid gap-6">
        <Section title="Cataract Classification">
          <div className="space-y-4">
            <PatternTable patterns={cataractPatterns} title="Morphological Patterns" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Age-Related Changes">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Loss of lens fiber nuclei and organelles</li>
                  <li>Increased lens fiber density (compaction)</li>
                  <li>Crystallin protein aggregation</li>
                  <li>Decreased antioxidant capacity</li>
                  <li>Oxidative damage to proteins</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Secondary Cataracts">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Diabetic (osmotic swelling, sorbitol)</li>
                  <li>Steroid-induced (PSC type)</li>
                  <li>Traumatic (rosette pattern)</li>
                  <li>Uveitic</li>
                  <li>Radiation</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Histological Features">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Bladder Cells">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Swollen, rounded epithelial cells found in cortical cataracts. Represent abnormal lens fiber differentiation.
                </p>
              </DiagramCard>
              <DiagramCard title="Morgagnian Globules">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Round, refractile bodies representing degenerated lens protein. Found in liquefied cortex of hypermature cataracts.
                </p>
              </DiagramCard>
              <DiagramCard title="Anterior Subcapsular Plaque">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Fibrous metaplasia of lens epithelium. Associated with trauma or chronic inflammation.
                </p>
              </DiagramCard>
              <DiagramCard title="Elschnig Pearls">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Clusters of regenerating lens epithelial cells on posterior capsule after cataract surgery. Form secondary cataract.
                </p>
              </DiagramCard>
              <DiagramCard title="Soemmering Ring">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Ring of residual lens material left after cataract extraction. Composed of cortical remnants and proliferating epithelium.
                </p>
              </DiagramCard>
              <DiagramCard title="Calcium Deposits">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  May be seen in long-standing cataracts. Associated with hypercalcemia or chronic inflammation.
                </p>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Congenital Cataracts">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Etiology">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>TORCH infections (rubella classic)</li>
                  <li>Metabolic (galactosemia, hypocalcemia)</li>
                  <li>Chromosomal (Down syndrome, trisomy 13)</li>
                  <li>Hereditary (AD most common)</li>
                  <li>Persistent fetal vasculature</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Morphological Types">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Polar (anterior or posterior)</li>
                  <li>Nuclear</li>
                  <li>Lamellar/zonular</li>
                  <li>Total (complete)</li>
                  <li>Sutural</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Rubella Syndrome">
              Congenital rubella causes cataracts, heart defects, and deafness (classic triad). The lens may contain live virus. Rubella cataracts often show retention of lens cell nuclei (failure of denucleation).
            </InfoBox>
          </div>
        </Section>

        <Section title="Lens-Related Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Phacolytic Glaucoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Hypermature cataract</li>
                  <li>Lens protein leaks through intact capsule</li>
                  <li>Macrophages engulf protein</li>
                  <li>Trabecular meshwork obstruction</li>
                  <li>Open angle, high IOP</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Phacoanaphylactic Uveitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Lens capsule rupture (trauma/surgery)</li>
                  <li>Immune response to lens proteins</li>
                  <li>Zonal granulomatous inflammation</li>
                  <li>Epithelioid and giant cells around lens</li>
                  <li>Now called "lens-induced uveitis"</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Phacomorphic Glaucoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Intumescent (swollen) cataract</li>
                  <li>Mechanical angle closure</li>
                  <li>Lens pushes iris forward</li>
                  <li>Acute angle closure</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Ectopia Lentis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Lens subluxation or dislocation</li>
                  <li>Marfan syndrome (superotemporal)</li>
                  <li>Homocystinuria (inferonasal)</li>
                  <li>Trauma</li>
                  <li>Pseudoexfoliation</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Post-Surgical Changes">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Posterior Capsule Opacification">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common complication of cataract surgery</li>
                  <li>Lens epithelial cell proliferation</li>
                  <li>Migration onto posterior capsule</li>
                  <li>Elschnig pearls formation</li>
                  <li>Treated with YAG laser capsulotomy</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="IOL-Related Findings">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Capsular bag fibrosis</li>
                  <li>IOL opacification (rare with modern lenses)</li>
                  <li>Giant cell reaction to IOL</li>
                  <li>IOL dislocation</li>
                  <li>Capsular phimosis</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
