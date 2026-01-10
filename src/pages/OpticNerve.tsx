import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const opticNerveConditions = [
  {
    name: 'Glaucoma',
    features: ['Cupping of optic disc', 'NFL loss', 'Lamina cribrosa displacement'],
    significance: 'Progressive, irreversible vision loss',
  },
  {
    name: 'Ischemic Optic Neuropathy',
    features: ['Pale swelling acutely', 'Axonal loss', 'Gliosis chronically'],
    significance: 'Arteritic (GCA) vs non-arteritic',
  },
  {
    name: 'Optic Neuritis',
    features: ['Demyelination', 'Lymphocytic infiltrate', 'May progress to atrophy'],
    significance: 'Associated with MS in adults',
  },
  {
    name: 'Papilledema',
    features: ['Disc edema', 'Axoplasmic stasis', 'Drusen-like bodies'],
    significance: 'Increased intracranial pressure',
  },
]

export function OpticNerve() {
  return (
    <ModulePage
      title="Optic Nerve Pathology"
      description="Glaucoma, ischemia, inflammation, and neoplasia"
    >
      <div className="grid gap-6">
        <Section title="Glaucoma">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              A group of optic neuropathies characterized by progressive retinal ganglion cell loss and optic disc cupping.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Open Angle Glaucoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Trabecular meshwork dysfunction</li>
                  <li>Increased outflow resistance</li>
                  <li>Gradual optic nerve damage</li>
                  <li>Most common type</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Angle Closure Glaucoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Peripheral iris blocks trabecular meshwork</li>
                  <li>Acute or chronic</li>
                  <li>Peripheral anterior synechiae (PAS)</li>
                  <li>Pupillary block mechanism</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Optic Nerve Head Changes">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Cupping (increased cup-to-disc ratio)</li>
                  <li>Loss of neuroretinal rim</li>
                  <li>Lamina cribrosa posterior bowing</li>
                  <li>Nerve fiber layer atrophy</li>
                  <li>Cavernous degeneration of axons</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Secondary Glaucomas">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Neovascular (diabetes, CRVO)</li>
                  <li>Pigmentary</li>
                  <li>Pseudoexfoliation</li>
                  <li>Phacolytic/phacomorphic</li>
                  <li>Steroid-induced</li>
                  <li>Uveitic</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Vascular Disorders">
          <div className="space-y-4">
            <PatternTable patterns={opticNerveConditions.slice(1, 2)} title="Ischemic Optic Neuropathy" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Arteritic (GCA)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Giant cell arteritis</li>
                  <li>Age over 50, elevated ESR</li>
                  <li>Involves posterior ciliary arteries</li>
                  <li>Temporal artery biopsy diagnostic</li>
                  <li>Skip lesions may occur</li>
                  <li>Granulomatous inflammation of vessel wall</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Non-Arteritic (NAION)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Small cup "disc at risk"</li>
                  <li>Hypertension, diabetes</li>
                  <li>Nocturnal hypotension</li>
                  <li>Axonal swelling acutely</li>
                  <li>Sectoral atrophy chronically</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="GCA Emergency">
              Arteritic AION is an ophthalmic emergency. Without treatment, there is high risk of fellow eye involvement. Temporal artery biopsy should include adequate length (at least 2cm) due to skip lesions.
            </InfoBox>
          </div>
        </Section>

        <Section title="Inflammatory Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Optic Neuritis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Demyelinating disease</li>
                  <li>Perivenular lymphocytic infiltrates</li>
                  <li>Myelin loss with relative axonal sparing (early)</li>
                  <li>Associated with MS (especially retrobulbar)</li>
                  <li>May show Uhthoff phenomenon</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Neuromyelitis Optica (NMO)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Anti-aquaporin-4 antibodies</li>
                  <li>More severe than typical optic neuritis</li>
                  <li>Often bilateral</li>
                  <li>Poor visual recovery</li>
                  <li>Associated transverse myelitis</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Optic Nerve Tumors">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Optic Nerve Glioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Usually pilocytic astrocytoma (WHO grade I)</li>
                  <li>Childhood tumor, NF1 associated</li>
                  <li>Fusiform nerve enlargement</li>
                  <li>Rosenthal fibers, eosinophilic granular bodies</li>
                  <li>May extend to chiasm</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Optic Nerve Sheath Meningioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Middle-aged adults</li>
                  <li>Progressive vision loss</li>
                  <li>Tram-track sign on imaging</li>
                  <li>Meningothelial, psammomatous, or mixed</li>
                  <li>Psammoma bodies characteristic</li>
                </ul>
              </DiagramCard>
            </div>
            <DiagramCard title="Melanocytoma">
              <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                <li>Benign heavily pigmented tumor</li>
                <li>Most common at optic disc</li>
                <li>Jet black appearance</li>
                <li>Large polyhedral cells with abundant melanin</li>
                <li>Rare malignant transformation</li>
                <li>May cause visual field defect</li>
              </ul>
            </DiagramCard>
          </div>
        </Section>

        <Section title="Congenital Anomalies">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Optic Nerve Hypoplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Small optic disc</li>
                  <li>Double ring sign</li>
                  <li>Reduced number of axons</li>
                  <li>May be isolated or syndromic</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Optic Pit">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Herniation of retinal tissue into defect</li>
                  <li>Usually inferotemporal</li>
                  <li>May cause serous maculopathy</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Optic Disc Drusen">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Calcified hyaline deposits</li>
                  <li>Autofluorescent</li>
                  <li>May mimic papilledema</li>
                  <li>Buried (children) vs visible</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Optic Atrophy">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              Optic atrophy is the end result of many pathological processes, characterized by loss of retinal ganglion cells and their axons.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Ascending (Retrograde)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Damage at or behind eye</li>
                  <li>Retinal ganglion cell death</li>
                  <li>Wallerian degeneration of axons</li>
                  <li>Causes: glaucoma, CRAO, optic neuritis</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Descending (Anterograde)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Damage posterior to eye</li>
                  <li>Axonal degeneration proceeds toward eye</li>
                  <li>Transneuronal degeneration of RGCs</li>
                  <li>Causes: compressive lesions, chiasm tumors</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="info" title="Histology of Atrophy">
              Atrophic optic nerve shows loss of axons with gliosis. There is widening of the pial septa and thickening of the meninges. The nerve appears shrunken with increased collagen.
            </InfoBox>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
