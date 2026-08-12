import { useState } from 'react'
import { Question, QuizResult } from '../types/quiz'

interface Props {
  isOpen: boolean
  onClose: () => void
  questions: Question[]
  moduleTitle: string
  onSubmit: (results: QuizResult[]) => void
  isFinalTest?: boolean
  timeLimitMinutes?: number
}

export default function QuizModal({ isOpen, onClose, questions, moduleTitle, onSubmit, isFinalTest = false, timeLimitMinutes = 0 }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<QuizResult[]>([])

  if (!isOpen) return null

  const currentQuestion = questions[currentIndex]
  const total = questions.length
  const hasAnswered = answers[currentQuestion?.id] !== undefined

  const handleSelect = (idx: number) => {
    if (!currentQuestion) return
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: idx }))
  }

  const handleNext = () => {
    if (currentIndex < total - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      finishQuiz()
    }
  }

  const finishQuiz = () => {
    const computed: QuizResult[] = questions.map(q => ({
      question_id: q.id,
      selected_index: answers[q.id] ?? -1,
      is_correct: answers[q.id] === q.correct_index
    }))
    setResults(computed)
    setShowResults(true)
  }

  const handleSubmit = () => {
    onSubmit(results)
    setCurrentIndex(0)
    setAnswers({})
    setShowResults(false)
    setResults([])
    onClose()
  }

  const correctCount = results.filter(r => r.is_correct).length
  const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0
  const passed = scorePct >= 70

  if (showResults) {
    return (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="text-center mb-6">
            <div className={`text-5xl mb-3 ${passed ? 'text-green-500' : 'text-red-500'}`}>{passed ? '🎉' : '📝'}</div>
            <h3 className="text-xl font-bold text-gray-900">{isFinalTest ? 'Test Final' : moduleTitle}</h3>
            <div className="text-4xl font-black text-kamarenya-green my-2">{scorePct}%</div>
            <p className="text-gray-600 text-sm">{correctCount} / {total} bonnes réponses</p>
          </div>

          {isFinalTest && passed && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-center">
              <p className="text-green-800 font-semibold text-sm">✅ Félicitations ! Vous êtes certifié Kamarenya.</p>
            </div>
          )}
          {isFinalTest && !passed && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-center">
              <p className="text-red-800 font-semibold text-sm">❌ Seuil non atteint (70% requis). Une seule tentative autorisée.</p>
            </div>
          )}

          <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
            {results.map((r, i) => {
              const q = questions.find(q => q.id === r.question_id)!
              return (
                <div key={r.question_id} className={`p-3 rounded-lg text-sm ${r.is_correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                  <p className="font-semibold text-gray-800 mb-1">{i + 1}. {q.question}</p>
                  <p className={r.is_correct ? 'text-green-700' : 'text-red-700'}>Vous : {r.selected_index >= 0 ? q.options[r.selected_index] : '—'}</p>
                  {!r.is_correct && <p className="text-green-700 font-medium text-xs mt-1">✓ {q.options[q.correct_index]}</p>}
                </div>
              )
            })}
          </div>

          <button onClick={handleSubmit} className="w-full bg-kamarenya-green text-white font-bold py-3 rounded-xl hover:bg-kamarenya-light transition">
            {isFinalTest && passed ? 'Voir mon certificat →' : 'Fermer'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-gray-900">{isFinalTest ? '🎯 Test Final' : `📝 ${moduleTitle}`}</h3>
            <p className="text-xs text-gray-500">Question {currentIndex + 1} / {total}</p>
          </div>
          {isFinalTest && timeLimitMinutes > 0 && (
            <div className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-xs font-bold">⏱️ {timeLimitMinutes} min</div>
          )}
        </div>

        <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
          <div className="bg-kamarenya-green h-2 rounded-full transition-all" style={{ width: `${((currentIndex + 1) / total) * 100}%` }} />
        </div>

        <div className="mb-6">
          <p className="text-lg font-semibold text-gray-800 mb-4">{currentQuestion.question}</p>
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all text-sm ${
                  answers[currentQuestion.id] === idx
                    ? 'border-kamarenya-green bg-green-50 text-kamarenya-green'
                    : 'border-gray-200 hover:border-kamarenya-light hover:bg-gray-50'
                }`}
              >
                <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>{opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 font-medium px-4 py-2 text-sm">Abandonner</button>
          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className={`px-6 py-2 rounded-xl font-bold text-sm transition ${
              hasAnswered ? 'bg-kamarenya-gold text-kamarenya-dark hover:bg-yellow-500' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentIndex === total - 1 ? 'Terminer' : 'Suivant →'}
          </button>
        </div>
      </div>
    </div>
  )
}
