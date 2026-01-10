import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const rosetteTypes = [
  {
    name: 'Flexner-Wintersteiner',
    features: ['True lumen', 'Cells around central cavity', 'Apical junctions'],
    significance: 'Specific for retinoblastoma, represent photoreceptor differentiation',
  },
  {
    name: 'Homer Wright',
    features: ['No true lumen', 'Fibrillary center (neuropil)', 'Nuclear palisading'],
    significance: 'Non-specific, seen in neuroblastoma, PNET, medulloepithelioma',
  },
  {
    name: 'Fleurettes',
    features: ['Flower-like arrangement', 'Photoreceptor differentiation', 'Best prognosis'],
    significance: 'Indicate more differentiated retinoblastoma',
  },
]

export function Tumors() {
  return (
    <ModulePage
      title="Intraocular Tumors"
      description="Pediatric and adult ocular neoplasms"
    >
      <div className="grid gap-6">
        <Section title="Retinoblastoma">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              The most common primary intraocular malignancy in children. Associated with RB1 gene mutations (13q14).
            </p>
            <PatternTable patterns={rosetteTypes} title="Rosette Types" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Histologic Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Small round blue cells</li>
                  <li>High N:C ratio</li>
                  <li>Scant cytoplasm</li>
                  <li>Numerous mitoses and apoptosis</li>
                  <li>Necrosis with calcification</li>
                  <li>Rosettes and fleurettes</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Growth Patterns">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Endophytic:</strong> Into vitreous cavity, vitreous seeding</li>
                  <li><strong>Exophytic:</strong> Into subretinal space, retinal detachment</li>
                  <li><strong>Diffuse:</strong> Rare, flat growth, diagnostic challenge</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="High-Risk Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Optic nerve invasion (especially post-laminar)</li>
                  <li>Choroidal invasion (massive: ≥3mm)</li>
                  <li>Scleral invasion</li>
                  <li>Anterior chamber involvement</li>
                  <li>Extraocular extension</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Metastasis Routes">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Direct extension to CNS via optic nerve</li>
                  <li>Hematogenous to bone, liver</li>
                  <li>Lymphatic (if extraocular)</li>
                  <li>Subarachnoid seeding</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Trilateral Retinoblastoma">
              Patients with bilateral hereditary retinoblastoma have increased risk of pineoblastoma or other midline CNS tumors. This "trilateral" presentation carries poor prognosis.
            </InfoBox>
          </div>
        </Section>

        <Section title="Medulloepithelioma">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              A rare tumor arising from the non-pigmented ciliary epithelium, typically presenting in the first decade of life.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Histologic Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Cords and sheets of primitive neuroepithelial cells</li>
                  <li>Tubules lined by pseudostratified epithelium</li>
                  <li>Resembles embryonic neural tube</li>
                  <li>Homer Wright rosettes may be present</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Classification">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Non-teratoid:</strong> Pure neuroepithelial</li>
                  <li><strong>Teratoid:</strong> Heterologous elements (cartilage, muscle, brain)</li>
                  <li><strong>Benign vs Malignant:</strong> Based on pleomorphism, invasion, mitoses</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="info" title="Differential Diagnosis">
              The tubular pattern may mimic retinoblastoma or adenoma. Key distinguishing features include location (ciliary body), age of presentation, and the presence of heterologous elements in teratoid variants.
            </InfoBox>
          </div>
        </Section>

        <Section title="Uveal Melanoma">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              The most common primary intraocular malignancy in adults. See Uvea module for detailed discussion.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Cell Types">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Spindle A (best prognosis)</li>
                  <li>Spindle B</li>
                  <li>Epithelioid (worst prognosis)</li>
                  <li>Mixed</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="IHC Profile">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>S100 +</li>
                  <li>SOX10 +</li>
                  <li>Melan-A +</li>
                  <li>HMB-45 +</li>
                  <li>BAP1 loss (poor prognosis)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Molecular">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Monosomy 3 (metastatic risk)</li>
                  <li>8q gain</li>
                  <li>GNAQ/GNA11 mutations</li>
                  <li>Class 1 vs 2 GEP</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Lymphoma">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Primary Vitreoretinal Lymphoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Large B-cell lymphoma (DLBCL)</li>
                  <li>Masquerades as uveitis</li>
                  <li>Vitreous cells, subretinal infiltrates</li>
                  <li>High association with CNS lymphoma</li>
                  <li>Vitreous biopsy for diagnosis</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Secondary Intraocular Lymphoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Metastatic from systemic lymphoma</li>
                  <li>Primarily uveal involvement</li>
                  <li>Various subtypes possible</li>
                  <li>Choroidal thickening pattern</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Metastatic Tumors">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              Metastatic tumors are the most common intraocular malignancy overall, exceeding primary tumors.
            </p>
            <DiagramCard title="Key Points">
              <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                <li><strong>Most common site:</strong> Choroid (due to blood supply)</li>
                <li><strong>Women:</strong> Breast cancer most common primary</li>
                <li><strong>Men:</strong> Lung cancer most common primary</li>
                <li><strong>Features:</strong> Often multifocal, bilateral, creamy/yellow color</li>
                <li><strong>IHC:</strong> Essential to identify primary site</li>
              </ul>
            </DiagramCard>
          </div>
        </Section>

        <Section title="Tumor Mimics">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Retinoblastoma Mimics">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Persistent fetal vasculature (PFV)</li>
                  <li>Coats disease</li>
                  <li>Retinal dysplasia</li>
                  <li>Toxocariasis</li>
                  <li>Retinopathy of prematurity</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Melanoma Mimics">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Choroidal nevus</li>
                  <li>Melanocytoma</li>
                  <li>Choroidal hemangioma</li>
                  <li>Metastatic carcinoma</li>
                  <li>Hemorrhagic PED</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Lymphoma Mimics">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Chronic uveitis</li>
                  <li>Vitritis</li>
                  <li>Infectious endophthalmitis</li>
                  <li>Amelanotic melanoma</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
