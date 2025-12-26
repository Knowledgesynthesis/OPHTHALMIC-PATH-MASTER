import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Eye,
  Microscope,
  Circle,
  Layers,
  Palette,
  Activity,
  Target,
  Aperture,
  Brain,
  Globe,
  Baby,
  FlaskConical,
  AlertTriangle,
  BookOpen,
  ClipboardList,
} from 'lucide-react'

const modules = [
  {
    path: '/normal',
    title: 'Normal Anatomy',
    description: 'Cornea to retina, optic nerve layers',
    icon: Eye,
    color: 'text-blue-400',
  },
  {
    path: '/specimen',
    title: 'Specimen Handling',
    description: 'Globe orientation & sectioning',
    icon: Microscope,
    color: 'text-green-400',
  },
  {
    path: '/cornea',
    title: 'Corneal Pathology',
    description: 'Keratitis, dystrophies, degenerations',
    icon: Circle,
    color: 'text-cyan-400',
  },
  {
    path: '/conjunctiva',
    title: 'Conjunctiva',
    description: 'Reactive, inflammatory, neoplastic',
    icon: Layers,
    color: 'text-pink-400',
  },
  {
    path: '/uvea',
    title: 'Uvea',
    description: 'Iris, ciliary body, choroid',
    icon: Palette,
    color: 'text-purple-400',
  },
  {
    path: '/retina',
    title: 'Retina',
    description: 'Degenerative, inflammatory, infectious',
    icon: Activity,
    color: 'text-red-400',
  },
  {
    path: '/tumors',
    title: 'Intraocular Tumors',
    description: 'Retinoblastoma, melanoma, metastases',
    icon: Target,
    color: 'text-orange-400',
  },
  {
    path: '/lens',
    title: 'Lens Pathology',
    description: 'Cataract patterns, IOL changes',
    icon: Aperture,
    color: 'text-yellow-400',
  },
  {
    path: '/optic-nerve',
    title: 'Optic Nerve',
    description: 'Glaucoma, ischemia, demyelination',
    icon: Brain,
    color: 'text-emerald-400',
  },
  {
    path: '/orbit',
    title: 'Orbit Pathology',
    description: 'Inflammatory, neoplastic, infectious',
    icon: Globe,
    color: 'text-indigo-400',
  },
  {
    path: '/pediatric',
    title: 'Pediatric',
    description: 'Retinoblastoma, congenital anomalies',
    icon: Baby,
    color: 'text-rose-400',
  },
  {
    path: '/ihc-molecular',
    title: 'IHC & Molecular',
    description: 'Markers, BAP1, RB1 concepts',
    icon: FlaskConical,
    color: 'text-violet-400',
  },
  {
    path: '/pitfalls',
    title: 'Pitfalls & Mimics',
    description: 'Dangerous diagnostic traps',
    icon: AlertTriangle,
    color: 'text-amber-400',
  },
  {
    path: '/cases',
    title: 'Case Bank',
    description: 'Integrated synthetic cases',
    icon: BookOpen,
    color: 'text-teal-400',
  },
  {
    path: '/assessment',
    title: 'Assessment',
    description: 'Pattern-based questions',
    icon: ClipboardList,
    color: 'text-sky-400',
  },
]

export function Home() {
  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-4 rounded-full bg-[var(--color-primary)]/10">
            <Eye className="h-12 w-12 text-[var(--color-primary)]" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">Ophthalmic Path Master</h1>
        <p className="text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
          A comprehensive pathology-resident-level educational platform covering ophthalmic pathology
          through synthetic diagrams and pattern-based learning.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((module) => {
          const Icon = module.icon
          return (
            <Link key={module.path} to={module.path}>
              <Card className="h-full transition-all hover:border-[var(--color-primary)] hover:shadow-lg cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-[var(--color-secondary)] ${module.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{module.title}</CardTitle>
                      <CardDescription>{module.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          )
        })}
      </div>

      <Card className="border-[var(--color-primary)]/50 bg-[var(--color-primary)]/5">
        <CardHeader>
          <CardTitle className="text-[var(--color-primary)]">Educational Disclaimer</CardTitle>
          <CardDescription className="text-[var(--color-foreground)]/80">
            This application is for educational purposes only. All content is synthetic and
            diagrammatic. This tool should not be used for patient diagnosis or clinical
            decision-making. No real patient images or PHI are included.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
