import { useState } from 'react'
import { ModulePage } from '@/components/shared/ModulePage'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { InfoBox } from '@/components/shared/InfoBox'
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Question {
  id: string
  category: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const questions: Question[] = [
  {
    id: 'q1',
    category: 'Retina',
    question: 'Which rosette type is specific for retinoblastoma?',
    options: ['Homer Wright rosettes', 'Flexner-Wintersteiner rosettes', 'Perivascular pseudorosettes', 'Schiller-Duval bodies'],
    correctAnswer: 1,
    explanation: 'Flexner-Wintersteiner rosettes have a true lumen and are specific for retinoblastoma, representing photoreceptor differentiation. Homer Wright rosettes are non-specific and seen in many tumors.',
  },
  {
    id: 'q2',
    category: 'Cornea',
    question: 'Which stain would best demonstrate deposits in lattice corneal dystrophy?',
    options: ['Masson trichrome', 'Congo red', 'Alcian blue', 'PAS'],
    correctAnswer: 1,
    explanation: 'Lattice dystrophy is characterized by amyloid deposits that stain with Congo red and show apple-green birefringence under polarized light. Masson trichrome stains the hyaline in granular dystrophy.',
  },
  {
    id: 'q3',
    category: 'Uvea',
    question: 'Which molecular finding in uveal melanoma indicates the highest metastatic risk?',
    options: ['GNAQ mutation', 'GNA11 mutation', 'Monosomy 3 with BAP1 loss', 'Polysomy 8'],
    correctAnswer: 2,
    explanation: 'Monosomy 3 combined with BAP1 loss indicates Class 2 tumor with high metastatic risk. GNAQ/GNA11 mutations are early events and not prognostic.',
  },
  {
    id: 'q4',
    category: 'Conjunctiva',
    question: 'A salmon-colored conjunctival patch shows monoclonal B cells with light chain restriction. What is the most likely diagnosis?',
    options: ['Reactive lymphoid hyperplasia', 'MALT lymphoma', 'Diffuse large B-cell lymphoma', 'Follicular lymphoma'],
    correctAnswer: 1,
    explanation: 'MALT (mucosa-associated lymphoid tissue) lymphoma is the most common conjunctival lymphoma. It is low-grade, shows monoclonal B cells with light chain restriction, and typically appears as a salmon-colored patch.',
  },
  {
    id: 'q5',
    category: 'Orbit',
    question: 'In thyroid eye disease, which feature helps distinguish it from idiopathic orbital inflammation on imaging?',
    options: ['Bilateral involvement', 'Lacrimal gland enlargement', 'Muscle belly enlargement with tendon sparing', 'Optic nerve involvement'],
    correctAnswer: 2,
    explanation: 'In thyroid eye disease, the extraocular muscles are enlarged but the tendons are typically spared early in the disease. In idiopathic orbital inflammation, the entire muscle including the tendon may be involved.',
  },
  {
    id: 'q6',
    category: 'Optic Nerve',
    question: 'Which finding on temporal artery biopsy confirms giant cell arteritis?',
    options: ['Neutrophilic infiltrate', 'Granulomatous inflammation with giant cells', 'Fibrinoid necrosis alone', 'Lymphocytic vasculitis'],
    correctAnswer: 1,
    explanation: 'Giant cell arteritis shows granulomatous inflammation of the arterial wall with multinucleated giant cells, often associated with disruption of the internal elastic lamina. Skip lesions may occur.',
  },
  {
    id: 'q7',
    category: 'Pediatric',
    question: 'Which condition is most commonly confused with retinoblastoma clinically (pseudoretinoblastoma)?',
    options: ['Uveal melanoma', 'Persistent fetal vasculature', 'Choroidal hemangioma', 'Optic nerve glioma'],
    correctAnswer: 1,
    explanation: 'Persistent fetal vasculature (formerly PHPV) presents with leukocoria and can mimic retinoblastoma. Other pseudoretinoblastomas include Coats disease, toxocariasis, and retinopathy of prematurity.',
  },
  {
    id: 'q8',
    category: 'Lens',
    question: 'Which type of cataract is most associated with corticosteroid use?',
    options: ['Nuclear sclerotic', 'Cortical', 'Posterior subcapsular', 'Anterior polar'],
    correctAnswer: 2,
    explanation: 'Posterior subcapsular cataracts are classically associated with corticosteroid use. They are also seen with diabetes, uveitis, and radiation exposure.',
  },
  {
    id: 'q9',
    category: 'IHC',
    question: 'Which marker is most specific for melanocytic differentiation?',
    options: ['S100', 'SOX10', 'CD68', 'CK7'],
    correctAnswer: 1,
    explanation: 'SOX10 is highly sensitive and specific for melanocytic (and Schwannian) differentiation. S100 is sensitive but less specific as it also marks other cell types including some carcinomas.',
  },
  {
    id: 'q10',
    category: 'Pitfalls',
    question: 'How do you differentiate melanocytoma from melanoma on histology?',
    options: [
      'Melanocytoma is always non-pigmented',
      'Melanocytoma has high mitotic rate',
      'Melanocytoma shows bland nuclei with low Ki-67 on bleached sections',
      'Melanocytoma shows epithelioid cells',
    ],
    correctAnswer: 2,
    explanation: 'Melanocytoma is heavily pigmented with large polyhedral cells. On bleached sections, the nuclei appear bland with low mitotic activity and low Ki-67 (<1%). This contrasts with melanoma which shows atypia and higher proliferation.',
  },
  {
    id: 'q11',
    category: 'Cornea',
    question: 'Which organism produces septate hyphae with acute angle branching?',
    options: ['Mucor', 'Aspergillus', 'Candida', 'Acanthamoeba'],
    correctAnswer: 1,
    explanation: 'Aspergillus produces septate hyphae with acute angle (45°) branching. Mucor/Rhizopus species produce broad, non-septate hyphae with 90° branching. Candida shows yeast and pseudohyphae.',
  },
  {
    id: 'q12',
    category: 'Retina',
    question: 'What is the most common primary site for metastatic tumors to the choroid in women?',
    options: ['Lung', 'Breast', 'Colon', 'Melanoma'],
    correctAnswer: 1,
    explanation: 'Breast cancer is the most common primary site for choroidal metastases in women. In men, lung cancer is the most common primary site. The choroid is a favored site due to its rich blood supply.',
  },
]

export function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  )
  const [showResults, setShowResults] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const handleSelectAnswer = (answerIndex: number) => {
    if (selectedAnswers[currentQuestion] !== null) return
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
    setShowExplanation(true)
  }

  const handleNext = () => {
    setShowExplanation(false)
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(questions.length).fill(null))
    setShowResults(false)
    setShowExplanation(false)
  }

  const correctCount = selectedAnswers.filter(
    (answer, index) => answer === questions[index].correctAnswer
  ).length

  if (showResults) {
    return (
      <ModulePage
        title="Assessment Results"
        description="Session-only quiz performance"
      >
        <div className="space-y-6 pb-20 lg:pb-8">
          <Card>
            <CardHeader>
              <CardTitle>Quiz Complete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center py-8">
                <p className="text-4xl font-bold text-[var(--color-primary)]">
                  {correctCount} / {questions.length}
                </p>
                <p className="text-[var(--color-muted-foreground)] mt-2">
                  You answered {correctCount} out of {questions.length} questions correctly this session.
                </p>
              </div>

              <div className="space-y-2">
                {questions.map((q, index) => {
                  const isCorrect = selectedAnswers[index] === q.correctAnswer
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-lg border',
                        isCorrect
                          ? 'border-green-500/50 bg-green-500/10'
                          : 'border-red-500/50 bg-red-500/10'
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm font-medium">{q.question}</p>
                        {!isCorrect && (
                          <p className="text-xs text-[var(--color-muted-foreground)] mt-1">
                            Correct answer: {q.options[q.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <Button onClick={handleRestart} className="w-full mt-4">
                <RotateCcw className="h-4 w-4 mr-2" />
                Restart Quiz
              </Button>
            </CardContent>
          </Card>
        </div>
      </ModulePage>
    )
  }

  const question = questions[currentQuestion]
  const selectedAnswer = selectedAnswers[currentQuestion]
  const isAnswered = selectedAnswer !== null
  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <ModulePage
      title="Assessment"
      description="Test your ophthalmic pathology knowledge"
    >
      <div className="space-y-6 pb-20 lg:pb-8">
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--color-muted-foreground)]">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-[var(--color-secondary)] text-[var(--color-secondary-foreground)]">
            {question.category}
          </span>
        </div>

        <div className="w-full bg-[var(--color-secondary)] rounded-full h-2">
          <div
            className="bg-[var(--color-primary)] h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {question.options.map((option, index) => {
              let buttonClass = 'border-[var(--color-border)] hover:border-[var(--color-primary)]'

              if (isAnswered) {
                if (index === question.correctAnswer) {
                  buttonClass = 'border-green-500 bg-green-500/10'
                } else if (index === selectedAnswer && !isCorrect) {
                  buttonClass = 'border-red-500 bg-red-500/10'
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={isAnswered}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border transition-colors',
                    buttonClass,
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full border flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {isAnswered && index === question.correctAnswer && (
                      <CheckCircle className="h-5 w-5 text-green-500 ml-auto" />
                    )}
                    {isAnswered && index === selectedAnswer && !isCorrect && (
                      <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                    )}
                  </div>
                </button>
              )
            })}
          </CardContent>
        </Card>

        {showExplanation && (
          <InfoBox type={isCorrect ? 'tip' : 'info'} title="Explanation">
            {question.explanation}
          </InfoBox>
        )}

        {isAnswered && (
          <Button onClick={handleNext} className="w-full">
            {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'}
          </Button>
        )}
      </div>
    </ModulePage>
  )
}
