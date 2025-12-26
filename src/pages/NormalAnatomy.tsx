import { ModulePage } from '@/components/shared/ModulePage'
import { Section } from '@/components/shared/Section'
import { LayerDiagram } from '@/components/shared/LayerDiagram'
import { DiagramCard } from '@/components/shared/DiagramCard'
import { InfoBox } from '@/components/shared/InfoBox'

const corneaLayers = [
  { name: 'Epithelium', color: '#60A5FA', description: 'Stratified squamous, 5-6 layers, rapid regeneration' },
  { name: "Bowman's Layer", color: '#34D399', description: 'Acellular collagen, does not regenerate' },
  { name: 'Stroma', color: '#A78BFA', description: '90% of corneal thickness, regular collagen lamellae' },
  { name: "Descemet's Membrane", color: '#F472B6', description: 'Basement membrane of endothelium, thickens with age' },
  { name: 'Endothelium', color: '#FBBF24', description: 'Single layer, pump function, does not regenerate' },
]

const retinaLayers = [
  { name: 'RPE', color: '#1F2937', description: 'Retinal pigment epithelium - phagocytosis, vitamin A metabolism' },
  { name: 'Photoreceptor Layer', color: '#6366F1', description: 'Rods and cones - outer/inner segments' },
  { name: 'OLM', color: '#EC4899', description: 'Outer limiting membrane' },
  { name: 'ONL', color: '#8B5CF6', description: 'Outer nuclear layer - photoreceptor nuclei' },
  { name: 'OPL', color: '#14B8A6', description: 'Outer plexiform layer - synapses' },
  { name: 'INL', color: '#F59E0B', description: 'Inner nuclear layer - bipolar, horizontal, amacrine, Müller cells' },
  { name: 'IPL', color: '#10B981', description: 'Inner plexiform layer - synapses' },
  { name: 'GCL', color: '#EF4444', description: 'Ganglion cell layer' },
  { name: 'NFL', color: '#3B82F6', description: 'Nerve fiber layer - ganglion cell axons' },
  { name: 'ILM', color: '#6B7280', description: 'Internal limiting membrane' },
]

export function NormalAnatomy() {
  return (
    <ModulePage
      title="Normal Ocular Anatomy"
      description="Understanding the layers and structures of the eye"
    >
      <div className="grid gap-6">
        <Section title="Cornea">
          <div className="space-y-4">
            <LayerDiagram layers={corneaLayers} title="Corneal Layers (Anterior to Posterior)" />
            <InfoBox type="tip" title="Clinical Correlation">
              The cornea is the most powerful refracting surface of the eye. Its transparency depends on the regular arrangement of stromal collagen fibrils and the dehydrating function of the endothelium.
            </InfoBox>
          </div>
        </Section>

        <Section title="Conjunctiva">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              The conjunctiva is a thin, transparent mucous membrane that covers the inner surface of the eyelids (palpebral) and the anterior surface of the sclera (bulbar).
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Structure">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Non-keratinized stratified columnar epithelium</li>
                  <li>Goblet cells for mucin production</li>
                  <li>Substantia propria (stroma)</li>
                  <li>Accessory lacrimal glands</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Regions">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Bulbar (covers sclera)</li>
                  <li>Palpebral (lines eyelids)</li>
                  <li>Fornix (reflection point)</li>
                  <li>Limbal (transition zone)</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Uvea (Vascular Coat)">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <DiagramCard title="Iris">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Anterior border layer</li>
                  <li>Stroma with melanocytes</li>
                  <li>Dilator muscle</li>
                  <li>Sphincter muscle</li>
                  <li>Pigmented epithelium (2 layers)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Ciliary Body">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Pars plicata (ciliary processes)</li>
                  <li>Pars plana (flat portion)</li>
                  <li>Ciliary muscle (accommodation)</li>
                  <li>Pigmented & non-pigmented epithelium</li>
                  <li>Aqueous humor production</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Choroid">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Suprachoroidal space</li>
                  <li>Large vessel layer (Haller)</li>
                  <li>Medium vessel layer (Sattler)</li>
                  <li>Choriocapillaris</li>
                  <li>Bruch's membrane</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Retina">
          <div className="space-y-4">
            <LayerDiagram layers={retinaLayers} title="Retinal Layers (Outer to Inner)" />
            <InfoBox type="info" title="Müller Cells">
              Müller cells are the principal glial cells of the retina, spanning from ILM to OLM. They provide structural support, metabolic functions, and maintain retinal homeostasis.
            </InfoBox>
          </div>
        </Section>

        <Section title="Lens">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Structure">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Capsule (basement membrane)</li>
                  <li>Anterior epithelium (single layer)</li>
                  <li>Cortex (younger fibers)</li>
                  <li>Nucleus (older, compacted fibers)</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Key Features">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Avascular - nutrients from aqueous</li>
                  <li>Fibers lose nuclei and organelles</li>
                  <li>Crystallins maintain transparency</li>
                  <li>Continuous fiber production throughout life</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Optic Nerve">
          <div className="space-y-4">
            <p className="text-[var(--color-muted-foreground)]">
              The optic nerve head (optic disc) is where ganglion cell axons exit the eye. It has no photoreceptors (physiological blind spot).
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Regions">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Surface nerve fiber layer</li>
                  <li>Prelaminar region</li>
                  <li>Lamina cribrosa</li>
                  <li>Retrolaminar region</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Blood Supply">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Central retinal artery (surface)</li>
                  <li>Short posterior ciliary arteries (deep)</li>
                  <li>Circle of Zinn-Haller</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>

        <Section title="Orbit">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <DiagramCard title="Contents">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>Globe</li>
                  <li>Extraocular muscles (6)</li>
                  <li>Optic nerve</li>
                  <li>Lacrimal gland</li>
                  <li>Orbital fat</li>
                  <li>Blood vessels and nerves</li>
                </ul>
              </DiagramCard>
              <DiagramCard title="Extraocular Muscles">
                <ul className="list-disc list-inside space-y-1 text-sm text-[var(--color-muted-foreground)]">
                  <li>4 rectus muscles (SR, IR, MR, LR)</li>
                  <li>2 oblique muscles (SO, IO)</li>
                  <li>Levator palpebrae superioris</li>
                </ul>
              </DiagramCard>
            </div>
          </div>
        </Section>
      </div>
    </ModulePage>
  )
}
