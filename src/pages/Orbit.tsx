import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { PatternTable } from '@/components/shared/PatternTable'
import { InfoBox } from '@/components/shared/InfoBox'

const orbitalLesionCategories = [
  {
    name: 'Inflammatory',
    features: ['Idiopathic orbital inflammation', 'Thyroid orbitopathy', 'IgG4-related disease'],
    significance: 'Most common cause of proptosis in adults',
  },
  {
    name: 'Lymphoproliferative',
    features: ['Reactive hyperplasia', 'Atypical hyperplasia', 'Lymphoma'],
    significance: 'Salmon patch appearance clinically',
  },
  {
    name: 'Vascular',
    features: ['Capillary hemangioma', 'Cavernous hemangioma', 'Lymphangioma'],
    significance: 'Common in children (hemangioma)',
  },
  {
    name: 'Lacrimal Gland',
    features: ['Dacryoadenitis', 'Pleomorphic adenoma', 'Adenoid cystic carcinoma'],
    significance: 'Superior lateral orbit location',
  },
]

export function Orbit() {
  return (
    <ModulePage
      title="Orbit Pathology"
      description="Inflammatory, neoplastic, and infectious orbital diseases"
    >
      <div className="grid gap-6">
        <Section title="Orbital Lesion Categories">
          <div className="space-y-4">
            <PatternTable patterns={orbitalLesionCategories} title="Major Categories" />
          </div>
        </Section>

        <Section title="Inflammatory Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Idiopathic Orbital Inflammation (IOI)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Previously "orbital pseudotumor"</li>
                  <li>Polymorphous infiltrate (lymphs, plasma cells)</li>
                  <li>Fibrosis in chronic cases</li>
                  <li>May affect any orbital structure</li>
                  <li>Diagnosis of exclusion</li>
                  <li>Steroid responsive</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Thyroid Eye Disease (TED)">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Graves disease most common cause</li>
                  <li>Extraocular muscle enlargement</li>
                  <li>Muscle belly spared, tendon involved late</li>
                  <li>Lymphocytic infiltration of muscles</li>
                  <li>GAG deposition and fibrosis</li>
                  <li>Inferior and medial recti most affected</li>
                </ul>
              </DiagramCard>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="IgG4-Related Disease">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Bilateral lacrimal gland enlargement typical</li>
                  <li>Dense lymphoplasmacytic infiltrate</li>
                  <li>Storiform fibrosis</li>
                  <li>Obliterative phlebitis</li>
                  <li>Increased IgG4+ plasma cells (over 40%)</li>
                  <li>May involve multiple organs</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Sarcoidosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Non-caseating granulomas</li>
                  <li>Lacrimal gland common site</li>
                  <li>May cause optic neuropathy</li>
                  <li>Uveitis may coexist</li>
                  <li>Systemic workup needed</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="tip" title="TED vs IOI">
              In thyroid eye disease, muscle tendons are spared early (muscle belly enlarged). In IOI, the whole muscle including tendon may be involved. This helps differentiate on imaging.
            </InfoBox>
          </div>
        </Section>

        <Section title="Lymphoid Lesions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Reactive Hyperplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Polyclonal population</li>
                  <li>Mixed B and T cells</li>
                  <li>Germinal centers present</li>
                  <li>Salmon patch clinically</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Atypical Hyperplasia">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Borderline features</li>
                  <li>May be clonal</li>
                  <li>Close follow-up needed</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="MALT Lymphoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common orbital lymphoma</li>
                  <li>Low-grade B-cell lymphoma</li>
                  <li>Monoclonal (light chain restriction)</li>
                  <li>Lymphoepithelial lesions</li>
                  <li>Indolent but systemic workup needed</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="warning" title="Flow Cytometry">
              Flow cytometry is essential for distinguishing reactive from neoplastic lymphoid proliferations. Light chain restriction (kappa or lambda predominance) indicates clonality.
            </InfoBox>
          </div>
        </Section>

        <Section title="Vascular Tumors">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Infantile Hemangioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common orbital tumor in children</li>
                  <li>Proliferating phase: GLUT1+</li>
                  <li>Involuting phase: fatty replacement</li>
                  <li>Strawberry nevus if superficial</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Cavernous Hemangioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common vascular tumor in adults</li>
                  <li>Well-encapsulated</li>
                  <li>Large blood-filled spaces</li>
                  <li>Smooth muscle in walls</li>
                  <li>Intraconal location typical</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Lymphangioma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Lymphatic malformation</li>
                  <li>Children and young adults</li>
                  <li>Ill-defined, infiltrative</li>
                  <li>Chocolate cysts from bleeding</li>
                  <li>D2-40 positive endothelium</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Lacrimal Gland Tumors">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Pleomorphic Adenoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common epithelial tumor</li>
                  <li>Benign mixed tumor</li>
                  <li>Ductal and myoepithelial elements</li>
                  <li>Chondromyxoid stroma</li>
                  <li>Must excise intact (recurrence risk)</li>
                  <li>Malignant transformation possible</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Adenoid Cystic Carcinoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common malignant lacrimal tumor</li>
                  <li>Cribriform "Swiss cheese" pattern</li>
                  <li>Perineural invasion characteristic</li>
                  <li>Basaloid cells around mucoid spaces</li>
                  <li>Poor prognosis</li>
                  <li>Pain suggests perineural spread</li>
                </ul>
              </DiagramCard>
            </div>
            <InfoBox type="info" title="50% Rule">
              About 50% of lacrimal gland lesions are epithelial tumors, and of epithelial tumors, about 50% are malignant. Pleomorphic adenoma and adenoid cystic carcinoma are the most common benign and malignant types respectively.
            </InfoBox>
          </div>
        </Section>

        <Section title="Pediatric Orbital Tumors">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Rhabdomyosarcoma">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common primary orbital malignancy in children</li>
                  <li>Embryonal type most common (orbit)</li>
                  <li>Small round blue cells</li>
                  <li>Cross-striations (rare)</li>
                  <li>Desmin, myogenin, MyoD1 positive</li>
                  <li>Excellent prognosis with treatment</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Dermoid Cyst">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Most common congenital orbital tumor</li>
                  <li>Choristoma (normal tissue, wrong location)</li>
                  <li>Lined by keratinized epithelium</li>
                  <li>Contains adnexal structures</li>
                  <li>Superolateral location typical</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Infectious Conditions">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <DiagramCard title="Orbital Cellulitis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Usually from sinusitis</li>
                  <li>Post-septal infection</li>
                  <li>Proptosis, limited motility</li>
                  <li>PMN infiltrate</li>
                  <li>May form abscess</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Mucormycosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Immunocompromised, diabetic</li>
                  <li>Broad, non-septate hyphae</li>
                  <li>Angioinvasive</li>
                  <li>Necrotic, black tissue</li>
                  <li>Emergency - high mortality</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Aspergillosis">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Septate, acute angle branching</li>
                  <li>Allergic, invasive, or mycetoma forms</li>
                  <li>May extend from sinuses</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
