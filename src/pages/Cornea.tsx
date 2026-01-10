import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const keratitisPatterns = [
  {
    name: 'Bacterial',
    features: ['PMN infiltrate', 'Stromal necrosis', 'Abscess formation'],
    significance: 'Rapid progression, central ulceration',
  },
  {
    name: 'Fungal',
    features: ['Feathery margins', 'Satellite lesions', 'Deep stromal extension'],
    significance: 'Indolent course, branching hyphae (special stains)',
  },
  {
    name: 'HSV',
    features: ['Dendritic ulcer pattern', 'Ghost vessels', 'Lipid keratopathy'],
    significance: 'Recurrent, may show Cowdry A inclusions',
  },
  {
    name: 'Acanthamoeba',
    features: ['Ring infiltrate', 'Perineural infiltration', 'Severe pain'],
    significance: 'Contact lens related, cysts on biopsy',
  },
]

const dystrophyPatterns = [
  {
    name: 'Map-Dot-Fingerprint',
    features: ['Epithelial basement membrane abnormality', 'Map-like patterns', 'Intraepithelial cysts'],
    significance: 'Most common dystrophy, recurrent erosions',
  },
  {
    name: 'Granular',
    features: ['Hyaline deposits', 'Masson trichrome positive', 'Central opacity, clear periphery'],
    significance: 'AD inheritance, TGFBI mutation',
  },
  {
    name: 'Lattice',
    features: ['Amyloid deposits', 'Congo red positive (birefringence)', 'Branching lines'],
    significance: 'AD inheritance, TGFBI mutation',
  },
  {
    name: 'Macular',
    features: ['GAG deposits', 'Alcian blue positive', 'Diffuse clouding'],
    significance: 'AR inheritance, CHST6 mutation',
  },
  {
    name: "Fuchs'",
    features: ['Guttae (excrescences of Descemet)', 'Endothelial cell loss', 'Stromal edema'],
    significance: 'Most common endothelial dystrophy',
  },
]

export function Cornea() {
  return (
    <ModulePage
      title="Corneal Pathology"
      description="Keratitis, dystrophies, and degenerations"
    >
      <div className="grid gap-6">
        <Section title="Infectious Keratitis">
          <div className="space-y-4">
            <PatternTable patterns={keratitisPatterns} title="Pattern Recognition" />
            <InfoBox type="warning" title="Pitfall">
              Fungal keratitis may be missed on H&E. Always use GMS and PAS stains when infection is suspected. Acanthamoeba requires special stains and may be confused with macrophages.
            </InfoBox>
          </div>
        </Section>

        <Section title="Corneal Dystrophies">
          <div className="space-y-4">
            <PatternTable patterns={dystrophyPatterns} title="IC3D Classification Patterns" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Epithelial/Bowman Layer">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Map-Dot-Fingerprint (EBMD)</li>
                  <li>Meesmann dystrophy</li>
                  <li>Reis-Bücklers dystrophy</li>
                  <li>Thiel-Behnke dystrophy</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Stromal">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Granular (Type 1 & 2)</li>
                  <li>Lattice (Type 1 & variants)</li>
                  <li>Macular</li>
                  <li>Schnyder crystalline</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="tip" title="TGFBI Dystrophies">
              Granular, lattice, and Reis-Bücklers dystrophies all result from TGFBI mutations. The specific mutation determines the type of deposit (hyaline vs amyloid) and clinical pattern.
            </InfoBox>
          </div>
        </Section>

        <Section title="Corneal Degenerations">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Band Keratopathy">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Calcium deposition in Bowman layer</li>
                  <li>Interpalpebral distribution</li>
                  <li>Associated with chronic inflammation</li>
                  <li>Hypercalcemia, uveitis, phthisis</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Pterygium">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>UV-related fibrovascular growth</li>
                  <li>Elastotic degeneration</li>
                  <li>Bowman destruction</li>
                  <li>Nasal more common than temporal</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Pinguecula">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Conjunctival elastic degeneration</li>
                  <li>Yellowish nodule</li>
                  <li>Does not invade cornea</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Terrien's Marginal">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Peripheral thinning</li>
                  <li>Lipid and vascularization</li>
                  <li>Intact epithelium</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Arcus Senilis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Lipid deposition</li>
                  <li>Clear zone at limbus</li>
                  <li>Age-related (or hyperlipidemia)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Salzmann's Nodular">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Subepithelial nodules</li>
                  <li>Hyaline material</li>
                  <li>Post-inflammatory</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Keratoconus">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              Non-inflammatory ectasia with progressive corneal thinning and conical protrusion.
            </p>
            <DiagramCard title="Histopathological Features">
              <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                <li>Stromal thinning at apex</li>
                <li>Breaks in Bowman layer</li>
                <li>Iron deposits at base of cone (Fleischer ring)</li>
                <li>Vogt striae (fine vertical lines)</li>
                <li>Scarring in advanced cases</li>
                <li>Hydrops: breaks in Descemet with acute edema</li>
              </ul>
            </DiagramCard>
          </div>
        </Section>

        <Section title="Post-Surgical Changes">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="LASIK/PRK">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Flap interface (LASIK)</li>
                  <li>Bowman layer absence (PRK)</li>
                  <li>Stromal thinning</li>
                  <li>Interface epithelial ingrowth (complication)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Corneal Transplant">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Graft-host junction</li>
                  <li>Rejection: lymphocytic infiltrate</li>
                  <li>Endothelial failure</li>
                  <li>Recurrence of original dystrophy</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
