import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const conjunctivalLesions = [
  {
    name: 'Papillary',
    features: ['Fibrovascular cores', 'Inflammatory cells', 'Giant papillae in severe cases'],
    significance: 'Allergic, contact lens, bacterial',
  },
  {
    name: 'Follicular',
    features: ['Lymphoid aggregates', 'Germinal centers', 'Avascular centers'],
    significance: 'Viral (adenovirus), chlamydial, toxic',
  },
  {
    name: 'Cicatrizing',
    features: ['Subepithelial fibrosis', 'Goblet cell loss', 'Symblepharon'],
    significance: 'OCP, Stevens-Johnson, trachoma',
  },
]

const squamousLesions = [
  {
    name: 'CIN Grade I',
    features: ['Dysplasia lower 1/3', 'Loss of polarity', 'Hyperchromatic nuclei'],
    significance: 'Mild dysplasia',
  },
  {
    name: 'CIN Grade II',
    features: ['Dysplasia lower 2/3', 'Mitoses present', 'Nuclear atypia'],
    significance: 'Moderate dysplasia',
  },
  {
    name: 'CIN Grade III/CIS',
    features: ['Full thickness dysplasia', 'Intact basement membrane', 'High mitotic rate'],
    significance: 'Carcinoma in situ',
  },
  {
    name: 'Invasive SCC',
    features: ['Basement membrane breach', 'Stromal invasion', 'Keratin pearls possible'],
    significance: 'Can invade orbit, metastasize',
  },
]

export function Conjunctiva() {
  return (
    <ModulePage
      title="Conjunctival Pathology"
      description="Inflammatory, reactive, and neoplastic lesions"
    >
      <div className="grid gap-6">
        <Section title="Inflammatory Patterns">
          <div className="space-y-4">
            <PatternTable patterns={conjunctivalLesions} title="Pattern Recognition" />
            <InfoBox type="info" title="Papillary vs Follicular">
              Papillary reactions have central vessels; follicular reactions have avascular lymphoid centers. This distinction helps differentiate allergic from viral/chlamydial conjunctivitis.
            </InfoBox>
          </div>
        </Section>

        <Section title="Degenerative Lesions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Pinguecula">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Elastotic degeneration of subepithelial tissue</li>
                  <li>UV exposure related</li>
                  <li>Yellowish nodule on conjunctiva</li>
                  <li>Does not extend onto cornea</li>
                  <li>Actinic elastosis on histology</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Pterygium">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Wing-shaped growth onto cornea</li>
                  <li>Elastotic degeneration</li>
                  <li>Fibrovascular tissue</li>
                  <li>Bowman layer destruction</li>
                  <li>Stocker's line (iron deposition)</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Squamous Neoplasia (OSSN)">
          <div className="space-y-4">
            <PatternTable patterns={squamousLesions} title="Conjunctival Intraepithelial Neoplasia Spectrum" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Risk Factors">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>UV exposure</li>
                  <li>HPV infection (types 16, 18)</li>
                  <li>HIV/immunosuppression</li>
                  <li>Older age</li>
                  <li>Fair skin</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="IHC Panel">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>p16: HPV-related cases positive</li>
                  <li>p53: Often mutant pattern</li>
                  <li>Ki-67: Increased in dysplasia</li>
                  <li>CK: Confirms epithelial origin</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Clinical Correlation">
              OSSN often appears at the limbus (transition zone). Look for leukoplakia, gelatinous appearance, or feeder vessels. May be confused with pterygium clinically.
            </InfoBox>
          </div>
        </Section>

        <Section title="Melanocytic Lesions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Racial Melanosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Benign pigmentation</li>
                  <li>Increased melanin in basal epithelium</li>
                  <li>No melanocytic proliferation</li>
                  <li>Common in darkly pigmented individuals</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Nevus">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common melanocytic lesion</li>
                  <li>Compound (most common)</li>
                  <li>Subepithelial (intradermal)</li>
                  <li>May contain cysts</li>
                  <li>Benign course</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="PAM">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Primary Acquired Melanosis</li>
                  <li>PAM without atypia: benign</li>
                  <li>PAM with atypia: premalignant</li>
                  <li>Risk of melanoma ~50% with severe atypia</li>
                </ul>
              </DiagramCard>
            </div>
            <Section title="Conjunctival Melanoma">
              <div className="space-y-4">
                <DiagramCard title="Key Features">
                  <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                    <li>Arises from PAM (75%), nevus (20%), or de novo (5%)</li>
                    <li>Epithelioid, spindle, or mixed cells</li>
                    <li>Junctional activity with pagetoid spread</li>
                    <li>Breslow thickness correlates with prognosis</li>
                    <li>Local recurrence common</li>
                    <li>Metastasis to regional nodes, then systemic</li>
                  </ul>
                </DiagramCard>
                <InfoBox type="tip" title="IHC for Melanoma">
                  Use SOX10, Melan-A, HMB-45 for confirmation. Ki-67 helps assess proliferation. Note that HMB-45 may be negative in spindle cell variants.
                </InfoBox>
              </div>
            </Section>
          </div>
        </Section>

        <Section title="Lymphoid Lesions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Reactive Lymphoid Hyperplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Polyclonal lymphoid population</li>
                  <li>Mixed B and T cells</li>
                  <li>Germinal centers present</li>
                  <li>Salmon-pink patch clinically</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="MALT Lymphoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Low-grade B-cell lymphoma</li>
                  <li>Monoclonal (light chain restriction)</li>
                  <li>Lymphoepithelial lesions</li>
                  <li>May be bilateral</li>
                  <li>Indolent course, systemic workup needed</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Diagnostic Pitfall">
              Distinguishing reactive lymphoid hyperplasia from low-grade lymphoma can be challenging. Flow cytometry and molecular studies for clonality are essential.
            </InfoBox>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
