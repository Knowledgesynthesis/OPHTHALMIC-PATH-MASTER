import { useState } from 'react'
import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { InfoBox } from '@/components/shared/InfoBox'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CaseData {
  id: string
  title: string
  category: string
  presentation: string
  findings: string[]
  ihc?: string[]
  differential: string[]
  diagnosis: string
  keyPoints: string[]
}

const cases: CaseData[] = [
  {
    id: 'case1',
    title: 'Pediatric Globe with White Pupil',
    category: 'Pediatric',
    presentation: '18-month-old with leukocoria and strabismus',
    findings: [
      'Small round blue cells with high N:C ratio',
      'Numerous mitoses and apoptotic bodies',
      'Areas of necrosis with calcification',
      'Flexner-Wintersteiner rosettes present',
      'Vitreous seeding identified',
    ],
    ihc: ['Synaptophysin positive', 'NSE positive'],
    differential: ['Retinoblastoma', 'Medulloepithelioma', 'Metastatic neuroblastoma'],
    diagnosis: 'Retinoblastoma with vitreous seeding',
    keyPoints: [
      'Flexner-Wintersteiner rosettes are specific for retinoblastoma',
      'Calcification and necrosis are characteristic',
      'Evaluate for optic nerve and choroidal invasion for staging',
    ],
  },
  {
    id: 'case2',
    title: 'Pigmented Choroidal Mass',
    category: 'Uvea',
    presentation: '65-year-old with progressive visual field defect',
    findings: [
      'Dome-shaped choroidal mass breaking through Bruch\'s membrane',
      'Mixed spindle and epithelioid cells',
      'Prominent nucleoli in epithelioid cells',
      'Scleral invasion via emissary channels',
    ],
    ihc: ['S100 positive', 'SOX10 positive', 'Melan-A positive', 'HMB-45 positive', 'BAP1 lost'],
    differential: ['Uveal melanoma', 'Choroidal metastasis', 'Melanocytoma'],
    diagnosis: 'Uveal melanoma (mixed cell type) with BAP1 loss',
    keyPoints: [
      'Epithelioid cells confer worse prognosis than spindle cells',
      'BAP1 loss indicates high metastatic risk',
      'Recommend chromosome 3 analysis and GEP',
    ],
  },
  {
    id: 'case3',
    title: 'Limbal Mass',
    category: 'Conjunctiva',
    presentation: '72-year-old with raised limbal lesion, outdoor worker',
    findings: [
      'Full-thickness epithelial dysplasia',
      'Loss of polarity and maturation',
      'Hyperchromatic nuclei with mitoses',
      'Focal invasion through basement membrane',
    ],
    ihc: ['p16 strongly positive (block pattern)', 'p53 diffusely positive', 'Ki-67 high (>50%)'],
    differential: ['Squamous cell carcinoma', 'CIN III', 'Pterygium with atypia'],
    diagnosis: 'Invasive squamous cell carcinoma (HPV-related)',
    keyPoints: [
      'Block p16 positivity suggests HPV association',
      'UV exposure and HPV are major risk factors',
      'Complete excision with clear margins essential',
    ],
  },
  {
    id: 'case4',
    title: 'Corneal Opacity',
    category: 'Cornea',
    presentation: '45-year-old with progressive bilateral corneal clouding, family history positive',
    findings: [
      'Stromal deposits with granular appearance',
      'Hyaline material between lamellae',
      'Clear zone at periphery',
      'Bowman layer involvement',
    ],
    ihc: ['Masson trichrome: bright red deposits'],
    differential: ['Granular dystrophy', 'Lattice dystrophy', 'Macular dystrophy'],
    diagnosis: 'Granular corneal dystrophy (Type 1)',
    keyPoints: [
      'Masson trichrome positive (red) for hyaline',
      'Congo red negative (excludes amyloid/lattice)',
      'TGFBI gene mutation',
    ],
  },
  {
    id: 'case5',
    title: 'Proptosis in Adult',
    category: 'Orbit',
    presentation: '55-year-old female with painless progressive proptosis',
    findings: [
      'Sheets of monotonous lymphoid cells',
      'Lymphoepithelial lesions in lacrimal gland',
      'Plasmacytoid features in some cells',
    ],
    ihc: ['CD20 positive', 'CD79a positive', 'Kappa light chain restricted', 'BCL-2 positive'],
    differential: ['MALT lymphoma', 'Reactive lymphoid hyperplasia', 'IgG4-related disease'],
    diagnosis: 'Extranodal marginal zone lymphoma (MALT lymphoma)',
    keyPoints: [
      'Light chain restriction confirms monoclonality',
      'Systemic staging workup required',
      'Generally indolent course',
    ],
  },
  {
    id: 'case6',
    title: 'Glaucomatous Globe',
    category: 'Optic Nerve',
    presentation: '70-year-old with end-stage glaucoma, enucleation for painful blind eye',
    findings: [
      'Marked optic disc cupping',
      'Loss of neuroretinal rim',
      'Lamina cribrosa posterior displacement',
      'Cavernous degeneration of axons',
      'Iris neovascularization with ectropion uveae',
    ],
    differential: ['Primary open-angle glaucoma', 'Neovascular glaucoma', 'Secondary glaucoma'],
    diagnosis: 'Neovascular glaucoma secondary to CRVO',
    keyPoints: [
      'Neovascularization of iris indicates ischemic drive',
      'Look for underlying cause (CRVO, diabetes)',
      'Advanced cupping is irreversible',
    ],
  },
  {
    id: 'case7',
    title: 'Pediatric Orbital Mass',
    category: 'Orbit',
    presentation: '4-year-old with rapidly progressive proptosis',
    findings: [
      'Small round blue cells',
      'Scattered cells with eosinophilic cytoplasm',
      'High mitotic rate',
      'Focal areas with cross-striations',
    ],
    ihc: ['Desmin positive', 'Myogenin positive', 'MyoD1 positive'],
    differential: ['Rhabdomyosarcoma', 'Lymphoma', 'Metastatic neuroblastoma', 'Ewing sarcoma'],
    diagnosis: 'Embryonal rhabdomyosarcoma',
    keyPoints: [
      'Most common primary orbital malignancy in children',
      'Myogenic markers confirm skeletal muscle differentiation',
      'Excellent prognosis with chemotherapy and radiation',
    ],
  },
  {
    id: 'case8',
    title: 'Flat Pigmented Conjunctival Lesion',
    category: 'Conjunctiva',
    presentation: '60-year-old with expanding flat pigmented lesion of bulbar conjunctiva',
    findings: [
      'Increased melanocytes along basal epithelium',
      'Nuclear atypia in melanocytes',
      'Pagetoid spread into epithelium',
      'No invasion through basement membrane',
    ],
    ihc: ['SOX10 positive', 'Melan-A positive', 'HMB-45 positive', 'Ki-67 increased'],
    differential: ['PAM with atypia', 'Conjunctival melanoma in situ', 'Racial melanosis', 'Nevus'],
    diagnosis: 'Primary acquired melanosis (PAM) with severe atypia',
    keyPoints: [
      'High risk of progression to invasive melanoma (~50%)',
      'Complete excision recommended',
      'Requires close long-term follow-up',
    ],
  },
]

function CaseCard({ caseData }: { caseData: CaseData }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showDiagnosis, setShowDiagnosis] = useState(false)

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{caseData.title}</CardTitle>
            <CardDescription className="mt-1">
              <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                {caseData.category}
              </span>
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </Button>
        </div>
      </CardHeader>
      {isExpanded && (
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-[var(--color-muted-foreground)]">Clinical Presentation</p>
            <p className="text-sm">{caseData.presentation}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-[var(--color-muted-foreground)]">Histopathological Findings</p>
            <ul className="list-disc list-inside text-sm space-y-1 mt-1">
              {caseData.findings.map((finding, i) => (
                <li key={i}>{finding}</li>
              ))}
            </ul>
          </div>

          {caseData.ihc && (
            <div>
              <p className="text-sm font-medium text-[var(--color-muted-foreground)]">IHC/Special Stains</p>
              <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                {caseData.ihc.map((stain, i) => (
                  <li key={i}>{stain}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="text-sm font-medium text-[var(--color-muted-foreground)]">Differential Diagnosis</p>
            <ul className="list-disc list-inside text-sm space-y-1 mt-1">
              {caseData.differential.map((dx, i) => (
                <li key={i}>{dx}</li>
              ))}
            </ul>
          </div>

          {!showDiagnosis ? (
            <Button onClick={() => setShowDiagnosis(true)} variant="outline" className="w-full">
              Reveal Diagnosis
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30">
                <p className="text-sm font-medium text-[var(--color-primary)]">Diagnosis</p>
                <p className="text-lg font-semibold mt-1">{caseData.diagnosis}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-[var(--color-muted-foreground)]">Key Teaching Points</p>
                <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                  {caseData.keyPoints.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  )
}

export function Cases() {
  const categories = [...new Set(cases.map((c) => c.category))]
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredCases = selectedCategory
    ? cases.filter((c) => c.category === selectedCategory)
    : cases

  return (
    <ModulePage
      title="Integrated Case Bank"
      description="Synthetic cases for pattern integration and diagnostic reasoning"
    >
      <div className="grid gap-6">
        <Section title="Case Categories">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              All Cases
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        </Section>

        <InfoBox type="info" title="How to Use These Cases">
          Click on a case to expand it. Review the clinical presentation and pathological findings,
          consider the differential diagnosis, then reveal the final diagnosis and key teaching points.
          These are synthetic educational cases for pattern recognition practice.
        </InfoBox>

        <div className="grid gap-4">
          {filteredCases.map((caseData) => (
            <CaseCard key={caseData.id} caseData={caseData} />
          ))}
        </div>
      </div>
    </ModulePage>
  )
}
