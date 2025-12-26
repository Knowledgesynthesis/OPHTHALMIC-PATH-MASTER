import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const vascularPatterns = [
  {
    name: 'Diabetic Retinopathy',
    features: ['Microaneurysms', 'Pericyte loss', 'BM thickening', 'Neovascularization'],
    significance: 'Leading cause of blindness in working-age adults',
  },
  {
    name: 'Hypertensive Retinopathy',
    features: ['Arteriolar narrowing', 'AV nicking', 'Cotton wool spots', 'Flame hemorrhages'],
    significance: 'Arteriolar wall thickening, may see fibrinoid necrosis',
  },
  {
    name: 'Central Retinal Artery Occlusion',
    features: ['Inner retinal infarction', 'Cherry red spot', 'Ischemic coagulative necrosis'],
    significance: 'Spare outer retina (choroidal supply)',
  },
  {
    name: 'Central Retinal Vein Occlusion',
    features: ['Hemorrhages all quadrants', 'Disk edema', 'Dilated tortuous veins'],
    significance: 'May lead to neovascular glaucoma',
  },
]

const degenerativeConditions = [
  {
    name: 'Age-Related Macular Degeneration',
    features: ['Drusen', 'RPE changes', 'Geographic atrophy or CNV'],
    significance: 'Leading cause of blindness in elderly',
  },
  {
    name: 'Retinitis Pigmentosa',
    features: ['Photoreceptor loss (rods first)', 'RPE migration ("bone spicules")', 'Waxy pallor disc'],
    significance: 'Inherited, progressive night blindness',
  },
]

export function Retina() {
  return (
    <ModulePage
      title="Retinal Pathology"
      description="Vascular, degenerative, inflammatory, and infectious conditions"
    >
      <div className="grid gap-6">
        <Section title="Vascular Retinopathy">
          <div className="space-y-4">
            <PatternTable patterns={vascularPatterns} title="Vascular Patterns" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Diabetic Retinopathy Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li><strong>Non-proliferative:</strong> Microaneurysms, dot/blot hemorrhages, hard exudates, cotton wool spots</li>
                  <li><strong>Proliferative:</strong> Neovascularization at disc or elsewhere, vitreous hemorrhage, tractional detachment</li>
                  <li><strong>Histology:</strong> Pericyte ghost cells, BM thickening, endothelial proliferation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Coats Disease">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Idiopathic retinal telangiectasia</li>
                  <li>Subretinal exudation (lipid-laden macrophages)</li>
                  <li>Abnormal vessels, aneurysms</li>
                  <li>Usually unilateral, young males</li>
                  <li>May mimic retinoblastoma</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Degenerative Conditions">
          <div className="space-y-4">
            <PatternTable patterns={degenerativeConditions} title="Degenerative Patterns" />
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="AMD - Dry Type">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Drusen: deposits between RPE and Bruch's</li>
                  <li>Hard drusen: small, discrete</li>
                  <li>Soft drusen: large, confluent</li>
                  <li>Geographic atrophy: RPE loss</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="AMD - Wet Type">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Choroidal neovascularization (CNV)</li>
                  <li>Breaks through Bruch's membrane</li>
                  <li>Subretinal hemorrhage/fluid</li>
                  <li>Disciform scar (end stage)</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="info" title="Drusen Composition">
              Drusen contain lipids, complement components, and proteins. They represent accumulation of debris from RPE metabolism. Cuticular (basal laminar) drusen are associated with membranoproliferative GN type II.
            </InfoBox>
          </div>
        </Section>

        <Section title="Infectious Retinitis">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="CMV Retinitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Immunocompromised patients</li>
                  <li>Full thickness necrosis</li>
                  <li>Owl's eye inclusions (nuclear)</li>
                  <li>Hemorrhagic "pizza pie" pattern</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Toxoplasmosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Granulomatous inflammation</li>
                  <li>Encysted organisms in retina</li>
                  <li>Chorioretinal scar</li>
                  <li>Satellite lesions</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="HSV/VZV Retinitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Acute retinal necrosis (ARN)</li>
                  <li>Peripheral necrotizing retinitis</li>
                  <li>Intranuclear inclusions</li>
                  <li>Arteriolar occlusion</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Candida Endophthalmitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>IV drug users, catheters</li>
                  <li>White fluffy chorioretinal lesions</li>
                  <li>Vitreous extension (string of pearls)</li>
                  <li>Yeast and pseudohyphae</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Endogenous Bacterial">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Septicemia, endocarditis</li>
                  <li>Roth spots (hemorrhage + white center)</li>
                  <li>PMN infiltrate</li>
                  <li>Abscess formation</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Syphilitic Retinitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Secondary or tertiary syphilis</li>
                  <li>Placoid lesions</li>
                  <li>Vasculitis</li>
                  <li>Lymphoplasmacytic infiltrate</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Retinal Detachment">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Rhegmatogenous">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Break in retina allows fluid in</li>
                  <li>Myopia, lattice degeneration</li>
                  <li>Post-surgical, trauma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Tractional">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Fibrovascular membranes pull retina</li>
                  <li>Proliferative diabetic retinopathy</li>
                  <li>Proliferative vitreoretinopathy (PVR)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Exudative/Serous">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Fluid accumulation without break</li>
                  <li>Tumors, inflammation</li>
                  <li>VKH, posterior scleritis</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Artifact vs Real">
              Artifactual retinal detachment from processing is common. Real detachments may show subretinal exudate, macrophages, photoreceptor degeneration, or RPE changes.
            </InfoBox>
          </div>
        </Section>

        <Section title="Developmental Anomalies">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Retinal Dysplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Disorganized retinal layers</li>
                  <li>Rosette formation</li>
                  <li>Associated with trisomies, PHPV</li>
                  <li>May mimic retinoblastoma</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Retinopathy of Prematurity">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Premature infants, supplemental O2</li>
                  <li>Incomplete retinal vascularization</li>
                  <li>Fibrovascular proliferation at ridge</li>
                  <li>May progress to detachment</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
