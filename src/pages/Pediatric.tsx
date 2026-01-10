import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const pediatricTumors = [
  {
    name: 'Retinoblastoma',
    features: ['Small blue cells', 'Rosettes', 'Necrosis/calcification'],
    significance: 'Most common intraocular malignancy in children',
  },
  {
    name: 'Medulloepithelioma',
    features: ['Tubules, cords', 'Neuroepithelial', 'Heterologous elements possible'],
    significance: 'Ciliary body tumor, variable behavior',
  },
  {
    name: 'Rhabdomyosarcoma',
    features: ['Small round blue cells', 'Myogenic markers', 'Embryonal subtype'],
    significance: 'Most common orbital malignancy in children',
  },
  {
    name: 'Optic Nerve Glioma',
    features: ['Pilocytic astrocytoma', 'Rosenthal fibers', 'NF1 associated'],
    significance: 'Most common optic nerve tumor in children',
  },
]

export function Pediatric() {
  return (
    <ModulePage
      title="Pediatric Ophthalmic Pathology"
      description="Congenital anomalies, tumors, and developmental conditions"
    >
      <div className="grid gap-6">
        <Section title="Pediatric Ocular Tumors">
          <div className="space-y-4">
            <PatternTable patterns={pediatricTumors} title="Major Pediatric Tumors" />
          </div>
        </Section>

        <Section title="Retinoblastoma (Detailed)">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Clinical Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Leukocoria (white pupil) - most common sign</li>
                  <li>Strabismus</li>
                  <li>Mean age: 18 months</li>
                  <li>Unilateral (60%) or bilateral (40%)</li>
                  <li>Bilateral suggests germline mutation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Genetics">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>RB1 gene (13q14) - tumor suppressor</li>
                  <li>Two-hit hypothesis (Knudson)</li>
                  <li>Hereditary: germline + somatic mutation</li>
                  <li>Sporadic: two somatic mutations</li>
                  <li>Hereditary cases have higher second tumor risk</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Flexner-Wintersteiner Rosettes">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  True rosettes with cells around a central lumen. Represent photoreceptor differentiation. Specific for retinoblastoma.
                </p>
              </DiagramCard>
              <DiagramCard title="Homer Wright Rosettes">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Pseudorosettes with fibrillary neuropil center, no true lumen. Non-specific, seen in many tumors.
                </p>
              </DiagramCard>
              <DiagramCard title="Fleurettes">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Flower-like photoreceptor differentiation. Indicates better differentiated tumor and improved prognosis.
                </p>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="High-Risk Features">
              Massive choroidal invasion (≥3mm), post-laminar optic nerve invasion, and combined choroidal + optic nerve invasion are high-risk features requiring adjuvant chemotherapy.
            </InfoBox>
          </div>
        </Section>

        <Section title="Developmental Anomalies">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Persistent Fetal Vasculature (PFV)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Previously PHPV (persistent hyperplastic primary vitreous)</li>
                  <li>Failure of fetal vasculature regression</li>
                  <li>Retrolental fibrovascular tissue</li>
                  <li>Microphthalmia</li>
                  <li>May mimic retinoblastoma (leukocoria)</li>
                  <li>Ciliary processes stretched</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Retinal Dysplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Disorganized retinal development</li>
                  <li>Rosettes of retinal tissue</li>
                  <li>Associated with trisomies (13, 18)</li>
                  <li>May occur with PFV</li>
                  <li>Can mimic retinoblastoma histologically</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Congenital Glaucoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Trabecular meshwork dysgenesis</li>
                  <li>Buphthalmos (enlarged globe)</li>
                  <li>Haab striae (Descemet breaks)</li>
                  <li>Corneal edema</li>
                  <li>May be primary or secondary</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Aniridia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Iris hypoplasia/absence</li>
                  <li>PAX6 gene mutations</li>
                  <li>Associated glaucoma, cataracts</li>
                  <li>WAGR syndrome: Wilms tumor risk</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Retinopathy of Prematurity (ROP)">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              A vasoproliferative disorder affecting premature infants, related to incomplete retinal vascularization and oxygen exposure.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Pathogenesis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Premature birth: incompletely vascularized retina</li>
                  <li>Hyperoxia: suppresses VEGF, vessel regression</li>
                  <li>Relative hypoxia: VEGF surge, neovascularization</li>
                  <li>Fibrovascular proliferation at vascular-avascular junction</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Stages">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Stage 1: Demarcation line</li>
                  <li>Stage 2: Ridge</li>
                  <li>Stage 3: Ridge with extraretinal fibrovascular tissue</li>
                  <li>Stage 4: Partial retinal detachment</li>
                  <li>Stage 5: Total retinal detachment</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Infectious Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="TORCH Infections">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Toxoplasma, Other, Rubella, CMV, HSV</li>
                  <li>Congenital cataracts (especially rubella)</li>
                  <li>Chorioretinitis</li>
                  <li>Microphthalmia</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Toxocariasis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Toxocara canis/cati</li>
                  <li>Granulomatous inflammation</li>
                  <li>Eosinophilic abscess</li>
                  <li>May mimic retinoblastoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Congenital Toxoplasmosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Macular chorioretinal scar</li>
                  <li>Necrotizing retinitis</li>
                  <li>Encysted organisms</li>
                  <li>Recurrences possible</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Phakomatoses">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Neurofibromatosis Type 1">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Optic nerve glioma</li>
                  <li>Lisch nodules (iris hamartomas)</li>
                  <li>Plexiform neurofibroma of eyelid</li>
                  <li>NF1 gene mutation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Tuberous Sclerosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Retinal astrocytic hamartoma</li>
                  <li>Mulberry-like calcified lesions</li>
                  <li>TSC1/TSC2 genes</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Von Hippel-Lindau">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Retinal capillary hemangioblastoma</li>
                  <li>Feeder vessels</li>
                  <li>VHL gene mutation</li>
                  <li>Associated with CNS tumors, renal cell carcinoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Sturge-Weber">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Port-wine stain (V1 distribution)</li>
                  <li>Diffuse choroidal hemangioma</li>
                  <li>Congenital glaucoma</li>
                  <li>Not inherited (somatic GNAQ mutation)</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
