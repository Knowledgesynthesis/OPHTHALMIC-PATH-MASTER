import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { InfoBox } from '@/components/shared/InfoBox'

export function Pitfalls() {
  return (
    <ModulePage
      title="Pitfalls & Dangerous Mimics"
      description="Common diagnostic traps in ophthalmic pathology"
    >
      <div className="grid gap-6">
        <Section title="Rosette Confusion">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="True Rosettes (Flexner-Wintersteiner)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Central true lumen present</li>
                  <li>Cells arranged around empty center</li>
                  <li>Apical junctions visible</li>
                  <li><strong>Specific for:</strong> Retinoblastoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Pseudorosettes (Homer Wright)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>No true lumen</li>
                  <li>Fibrillary neuropil center</li>
                  <li><strong>Non-specific:</strong> PNET, neuroblastoma, medulloepithelioma, retinoblastoma</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Key Point">
              Flexner-Wintersteiner rosettes are highly specific for retinoblastoma. Homer Wright pseudorosettes are non-specific and can be seen in many small round blue cell tumors.
            </InfoBox>
          </div>
        </Section>

        <Section title="Melanocytoma vs Melanoma">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Melanocytoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Jet black, heavily pigmented</li>
                  <li>Large polyhedral cells</li>
                  <li>Abundant cytoplasmic melanin</li>
                  <li>Bland nuclei (bleached sections needed)</li>
                  <li>Low Ki-67 (&lt;1%)</li>
                  <li>Benign behavior</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Melanoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Variable pigmentation</li>
                  <li>Spindle or epithelioid cells</li>
                  <li>Nuclear atypia, prominent nucleoli</li>
                  <li>Mitotic figures</li>
                  <li>Higher Ki-67</li>
                  <li>Invasive behavior</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="tip" title="Bleaching">
              Heavy pigmentation in melanocytoma obscures nuclear detail. Bleaching with potassium permanganate or hydrogen peroxide is essential to assess cytologic features.
            </InfoBox>
          </div>
        </Section>

        <Section title="Reactive vs Neoplastic Lymphoid">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Reactive Lymphoid Hyperplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Polyclonal population</li>
                  <li>Mixed B and T cells</li>
                  <li>Germinal centers with tingible body macrophages</li>
                  <li>Reactive architecture preserved</li>
                  <li>Polytypic light chains</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="MALT Lymphoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Monoclonal B-cell population</li>
                  <li>Light chain restriction (kappa OR lambda)</li>
                  <li>Lymphoepithelial lesions</li>
                  <li>Monocytoid B cells</li>
                  <li>Architectural effacement</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Diagnostic Challenge">
              Low-grade MALT lymphoma can closely mimic reactive hyperplasia. Flow cytometry for light chain restriction and/or molecular studies for clonality are essential for accurate diagnosis.
            </InfoBox>
          </div>
        </Section>

        <Section title="Inflammation vs Tumor Recurrence">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              In patients with prior malignancy, distinguishing treatment-related inflammation from tumor recurrence is critical.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Post-Treatment Inflammation">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Mixed inflammatory infiltrate</li>
                  <li>Fibrosis and scarring</li>
                  <li>No atypical cells</li>
                  <li>Negative for tumor markers</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Tumor Recurrence">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Atypical cells present</li>
                  <li>May be obscured by inflammation</li>
                  <li>Positive for original tumor markers</li>
                  <li>IHC essential for confirmation</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Degenerative Changes Mimicking Infection">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Calcific Band Keratopathy">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  May mimic corneal infection with opacity. However, calcification in Bowman layer without inflammatory infiltrate distinguishes it from infectious keratitis.
                </p>
              </DiagramCard>
              <DiagramCard title="Salzmann's Nodular Degeneration">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Subepithelial hyaline nodules may raise concern for neoplasia. Bland hyaline material without cellular atypia confirms degenerative nature.
                </p>
              </DiagramCard>
              <DiagramCard title="Drusen vs Infiltrates">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Large confluent drusen may appear as "lesions" on fundoscopy. Location beneath RPE and characteristic appearance distinguish from inflammatory infiltrates.
                </p>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Processing Artifacts">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Artifactual Retinal Detachment">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Very common processing artifact</li>
                  <li>Smooth separation of retina from RPE</li>
                  <li>No subretinal exudate or macrophages</li>
                  <li>Photoreceptors appear normal</li>
                  <li>Compare with clinical history</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Surgical vs True Disease">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Crush artifact at specimen margins</li>
                  <li>Cautery artifact (thermal damage)</li>
                  <li>May obscure tumor margins</li>
                  <li>Clinical correlation essential</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="tip" title="Clue">
              True retinal detachment shows photoreceptor outer segment degeneration, subretinal fluid with macrophages, and RPE changes. Artifactual detachment shows clean separation with intact structures.
            </InfoBox>
          </div>
        </Section>

        <Section title="Retinoblastoma Mimics">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              Multiple conditions can present with leukocoria and mimic retinoblastoma clinically.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Persistent Fetal Vasculature">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Retrolental fibrovascular tissue</li>
                  <li>Microphthalmia</li>
                  <li>Elongated ciliary processes</li>
                  <li>No rosettes or calcification</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Coats Disease">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Telangiectatic vessels</li>
                  <li>Subretinal exudate (lipid-laden macrophages)</li>
                  <li>No calcification</li>
                  <li>Older age at presentation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Toxocariasis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Granulomatous inflammation</li>
                  <li>Eosinophils, Charcot-Leyden crystals</li>
                  <li>May see larva</li>
                  <li>Positive serology</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Retinal Dysplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Disorganized retinal layers</li>
                  <li>Rosettes present</li>
                  <li>No mitoses or necrosis</li>
                  <li>Often with PFV</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="ROP (Advanced)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Premature infant</li>
                  <li>Fibrovascular tissue</li>
                  <li>Tractional detachment</li>
                  <li>Clinical history key</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Norrie Disease">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>X-linked, bilateral</li>
                  <li>Retinal dysplasia</li>
                  <li>May have hearing loss</li>
                  <li>NDP gene mutation</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="CIN vs Normal Variations">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Normal Epithelial Variations">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Acanthosis (reactive thickening)</li>
                  <li>Tangential sectioning artifact</li>
                  <li>Preserved polarity and maturation</li>
                  <li>Low Ki-67, normal p53</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="CIN Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Nuclear hyperchromasia</li>
                  <li>Loss of polarity</li>
                  <li>Increased N:C ratio</li>
                  <li>Mitoses above basal layer</li>
                  <li>Increased Ki-67, abnormal p53</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
