import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const melanocyticMarkers = [
  {
    name: 'S100',
    features: ['Nuclear and cytoplasmic staining', 'Highly sensitive', 'Low specificity'],
    significance: 'Positive in melanoma, neural tumors, some carcinomas',
  },
  {
    name: 'SOX10',
    features: ['Nuclear staining', 'Melanocyte lineage specific', 'Also labels Schwann cells'],
    significance: 'Highly sensitive and specific for melanoma',
  },
  {
    name: 'Melan-A/MART-1',
    features: ['Cytoplasmic staining', 'Melanoma specific', 'May be negative in spindle cell'],
    significance: 'Useful for melanocytic tumors, adrenal cortex also positive',
  },
  {
    name: 'HMB-45',
    features: ['Cytoplasmic staining', 'More specific than S100', 'May be patchy'],
    significance: 'Positive in melanoma and PEComas; less reliable in spindle cell variants',
  },
]

const molecularMarkers = [
  {
    name: 'BAP1',
    features: ['Nuclear staining (normal)', 'Loss indicates mutation', 'Germline or somatic'],
    significance: 'Loss in uveal melanoma = high metastatic risk',
  },
  {
    name: 'p16/CDKN2A',
    features: ['Nuclear staining', 'Tumor suppressor', 'Loss in various cancers'],
    significance: 'Loss may indicate dysplasia/malignancy',
  },
  {
    name: 'p53',
    features: ['Nuclear staining', 'Wild-type: weak/absent', 'Mutant: strong diffuse'],
    significance: 'Strong staining suggests mutation; seen in SCC and other malignancies',
  },
]

export function IHCMolecular() {
  return (
    <ModulePage
      title="IHC & Molecular Frameworks"
      description="Immunohistochemical and molecular concepts in ophthalmic pathology"
    >
      <div className="grid gap-6">
        <Section title="Melanocytic Markers">
          <div className="space-y-4">
            <PatternTable patterns={melanocyticMarkers} title="Common Melanocytic IHC Panel" />
            <InfoBox type="tip" title="Panel Approach">
              For melanocytic lesions, use a panel approach: SOX10 (most sensitive), Melan-A (specific), HMB-45 (confirms melanoma). S100 is sensitive but less specific. Always correlate with H&E morphology.
            </InfoBox>
          </div>
        </Section>

        <Section title="Molecular Prognostic Markers">
          <div className="space-y-4">
            <PatternTable patterns={molecularMarkers} title="Key Molecular Markers" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Uveal Melanoma Molecular Profile">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Class 1:</strong> Low metastatic risk, better prognosis</li>
                  <li><strong>Class 2:</strong> High metastatic risk, poor prognosis</li>
                  <li><strong>Monosomy 3:</strong> Loss of chromosome 3, metastatic risk</li>
                  <li><strong>8q gain:</strong> Poor prognosis</li>
                  <li><strong>BAP1 loss:</strong> Metastatic risk marker</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="GNAQ/GNA11 Mutations">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Found in 80-90% of uveal melanomas</li>
                  <li>Mutually exclusive</li>
                  <li>Early/initiating event</li>
                  <li>Not prognostic</li>
                  <li>Also seen in blue nevi</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Retinoblastoma">
          <div className="space-y-4">
            <DiagramCard title="RB1 Gene">
              <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                <li>Tumor suppressor gene at 13q14</li>
                <li>Two-hit hypothesis (Knudson)</li>
                <li>Hereditary: germline + somatic mutation</li>
                <li>Sporadic: two somatic mutations</li>
                <li>pRb protein regulates cell cycle</li>
                <li>IHC: loss of nuclear pRb expression</li>
              </ul>
            </DiagramCard>
            <InfoBox type="info" title="Second Malignancy Risk">
              Patients with germline RB1 mutations have increased risk of second malignancies, particularly osteosarcoma and soft tissue sarcomas. Radiation therapy increases this risk.
            </InfoBox>
          </div>
        </Section>

        <Section title="Squamous Lesions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Conjunctival SCC Panel">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>CK (pan-cytokeratin):</strong> Confirms epithelial origin</li>
                  <li><strong>p63:</strong> Squamous differentiation marker</li>
                  <li><strong>p16:</strong> HPV surrogate marker (block positive)</li>
                  <li><strong>Ki-67:</strong> Proliferation index, increased in dysplasia</li>
                  <li><strong>p53:</strong> Often mutant pattern in SCC</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="HPV in OSSN">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>HPV types 16, 18 most common</li>
                  <li>p16 overexpression suggests HPV</li>
                  <li>PCR or ISH can confirm</li>
                  <li>May have different prognosis</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Lymphoid Markers">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="B-Cell Markers">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>CD20:</strong> Pan-B cell marker</li>
                  <li><strong>CD79a:</strong> Pan-B cell marker</li>
                  <li><strong>PAX5:</strong> B-cell transcription factor</li>
                  <li><strong>BCL-2:</strong> May be overexpressed in lymphoma</li>
                  <li><strong>Kappa/Lambda:</strong> Light chain restriction = clonal</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="T-Cell Markers">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>CD3:</strong> Pan-T cell marker</li>
                  <li><strong>CD4:</strong> Helper T cells</li>
                  <li><strong>CD8:</strong> Cytotoxic T cells</li>
                  <li><strong>CD5:</strong> T cells, some B-cell lymphomas</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="MALT Lymphoma Diagnosis">
              MALT lymphoma requires demonstration of monoclonality. Flow cytometry for light chain restriction is the most sensitive method. IHC for kappa and lambda can be technically challenging.
            </InfoBox>
          </div>
        </Section>

        <Section title="Special Stains">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Congo Red">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Amyloid detection</li>
                  <li>Apple-green birefringence</li>
                  <li>Lattice corneal dystrophy</li>
                  <li>Amyloid tumors</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Masson Trichrome">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Hyaline deposits (red)</li>
                  <li>Granular corneal dystrophy</li>
                  <li>Collagen (blue)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Alcian Blue">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Mucopolysaccharides</li>
                  <li>Macular corneal dystrophy</li>
                  <li>GAGs (blue staining)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="GMS/PAS">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Fungal organisms</li>
                  <li>Basement membranes</li>
                  <li>Descemet membrane</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Iron Stains">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Perl's Prussian blue</li>
                  <li>Siderosis</li>
                  <li>Hemosiderin deposits</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Calcium Stains">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Von Kossa, Alizarin red</li>
                  <li>Band keratopathy</li>
                  <li>Calcification in tumors</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Molecular Testing Methods">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="FISH">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Chromosome copy number</li>
                  <li>Monosomy 3 in uveal melanoma</li>
                  <li>8q gain</li>
                  <li>RB1 deletion</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Gene Expression Profiling">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>DecisionDx-UM for uveal melanoma</li>
                  <li>Class 1 vs Class 2 classification</li>
                  <li>Prognostic stratification</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
