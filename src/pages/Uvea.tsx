import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const uveitisPatterns = [
  {
    name: 'Granulomatous',
    features: ['Mutton-fat KPs', 'Iris nodules', 'Giant cells/epithelioid cells'],
    significance: 'Sarcoidosis, TB, VKH, sympathetic ophthalmia',
  },
  {
    name: 'Non-granulomatous',
    features: ['Fine KPs', 'No iris nodules', 'Lymphoplasmacytic infiltrate'],
    significance: 'HLA-B27, viral, idiopathic',
  },
  {
    name: 'Phacoanaphylactic',
    features: ['Zonal granulomatous reaction', 'Centered on lens material', 'Giant cells around lens'],
    significance: 'Lens-induced, post-trauma or surgery',
  },
]

const melanocyticLesions = [
  {
    name: 'Iris Nevus',
    features: ['Flat or slightly elevated', 'Bland spindle cells', 'Does not distort pupil'],
    significance: 'Common, benign, monitor for growth',
  },
  {
    name: 'Melanocytoma',
    features: ['Jet black', 'Large polyhedral cells', 'Abundant cytoplasmic pigment'],
    significance: 'Benign, optic nerve head most common',
  },
  {
    name: 'Uveal Melanoma',
    features: ['Spindle or epithelioid cells', 'Mitotic activity', 'Scleral/vascular invasion'],
    significance: 'Most common primary intraocular malignancy in adults',
  },
]

export function Uvea() {
  return (
    <ModulePage
      title="Uveal Pathology"
      description="Iris, ciliary body, and choroid diseases"
    >
      <div className="grid gap-6">
        <Section title="Uveitis Patterns">
          <div className="space-y-4">
            <PatternTable patterns={uveitisPatterns} title="Inflammatory Patterns" />
            <InfoBox type="info" title="Sympathetic Ophthalmia">
              A bilateral granulomatous panuveitis occurring after penetrating trauma to one eye. The injured (exciting) eye and the fellow (sympathizing) eye both show granulomatous inflammation with Dalen-Fuchs nodules (aggregates of epithelioid cells between RPE and Bruch's membrane).
            </InfoBox>
          </div>
        </Section>

        <Section title="Melanocytic Lesions">
          <div className="space-y-4">
            <PatternTable patterns={melanocyticLesions} title="Uveal Melanocytic Lesions" />
          </div>
        </Section>

        <Section title="Uveal Melanoma">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Cell Types">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Spindle A:</strong> Slender, low-grade nuclei, indistinct nucleoli</li>
                  <li><strong>Spindle B:</strong> Plumper cells, visible nucleoli</li>
                  <li><strong>Epithelioid:</strong> Large, pleomorphic, prominent nucleoli - worst prognosis</li>
                  <li><strong>Mixed:</strong> Combination of spindle and epithelioid</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Prognostic Factors">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Tumor size (largest basal diameter, height)</li>
                  <li>Cell type (epithelioid worst)</li>
                  <li>Mitotic rate</li>
                  <li>Extraocular extension</li>
                  <li>Chromosome 3 monosomy (poor prognosis)</li>
                  <li>BAP1 loss (metastatic risk)</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Locations">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Choroid:</strong> Most common (~85%)</li>
                  <li><strong>Ciliary body:</strong> (~10%)</li>
                  <li><strong>Iris:</strong> (~5%) - best prognosis</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Patterns of Spread">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Breaks through Bruch's membrane (mushroom shape)</li>
                  <li>Scleral invasion via emissary channels</li>
                  <li>Optic nerve invasion (rare)</li>
                  <li>Hematogenous spread to liver (most common)</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Molecular Prognostics">
              Chromosome 3 monosomy and BAP1 loss are strong predictors of metastasis. Class 2 gene expression profile indicates high metastatic risk. These molecular markers are increasingly important for patient management.
            </InfoBox>
          </div>
        </Section>

        <Section title="Metastatic Tumors to Uvea">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              The uvea, particularly the choroid, is the most common site of intraocular metastasis due to its rich blood supply.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Common Primary Sites">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Breast (most common in women)</li>
                  <li>Lung (most common in men)</li>
                  <li>Gastrointestinal tract</li>
                  <li>Prostate</li>
                  <li>Kidney</li>
                  <li>Cutaneous melanoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Often multifocal and bilateral</li>
                  <li>Flat or minimally elevated</li>
                  <li>Less pigmented than melanoma</li>
                  <li>May have associated serous detachment</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="tip" title="IHC Differentiation">
              Use IHC to differentiate metastatic carcinoma (CK+, melanoma markers-) from melanoma (S100+, SOX10+, Melan-A+, CK-). TTF-1 suggests lung; GATA3/ER/PR suggest breast.
            </InfoBox>
          </div>
        </Section>

        <Section title="Other Uveal Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Iridocorneal Endothelial Syndrome">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Abnormal corneal endothelium</li>
                  <li>Peripheral anterior synechiae</li>
                  <li>Iris atrophy/holes</li>
                  <li>Secondary glaucoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Iris Cysts">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Primary (iris pigment epithelium)</li>
                  <li>Secondary (implantation, parasitic)</li>
                  <li>Epithelial lining on histology</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Choroidal Hemangioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Circumscribed or diffuse</li>
                  <li>Diffuse type: Sturge-Weber</li>
                  <li>Cavernous vascular spaces</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
