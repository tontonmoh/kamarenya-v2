import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useQuiz } from '../hooks/useQuiz'
import { supabase } from '../lib/supabase'
import { Module, Certificate, QuizResult } from '../types/quiz'
import QuizModal from '../components/QuizModal'
import CertificateBadge from '../components/CertificateBadge'
import ProgressBar from '../components/ProgressBar'

export default function Mooc() {
  const { user, profile } = useAuth()
  const { progress, getModuleQuestions, getFinalTestQuestions, submitModuleQuiz, hasCompletedAllModules, hasTakenFinalTest, refresh } = useQuiz(user?.id)
  const [modules, setModules] = useState<Module[]>([])
  const [activeModule, setActiveModule] = useState<number | null>(null)
  const [quizOpen, setQuizOpen] = useState(false)
  const [quizModuleId, setQuizModuleId] = useState<number | null>(null)
  const [finalTestOpen, setFinalTestOpen] = useState(false)
  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const [hasTakenTest, setHasTakenTest] = useState(false)
  const [allCompleted, setAllCompleted] = useState(false)

  useEffect(() => { loadModules(); checkFinalTestStatus() }, [])
  useEffect(() => { setAllCompleted(hasCompletedAllModules()) }, [progress])

  const loadModules = async () => {
    const { data } = await supabase.from('modules').select('*').order('ordre')
    if (data) setModules(data)
  }

  const checkFinalTestStatus = async () => {
    if (!user) return
    const taken = await hasTakenFinalTest()
    setHasTakenTest(taken)
    if (taken) {
      const { data } = await supabase.from('certificates').select('*').eq('user_id', user.id).single()
      if (data) setCertificate(data)
    }
  }

  const handleModuleComplete = async (moduleId: number) => {
    if (!user) return
    await supabase.from('user_progress').upsert({ user_id: user.id, module_id: moduleId, completed_at: new Date().toISOString() })
    await refresh()
  }

  const openModuleQuiz = (moduleId: number) => { setQuizModuleId(moduleId); setQuizOpen(true) }

  const handleModuleQuizSubmit = async (results: QuizResult[]) => {
    if (quizModuleId === null) return
    await submitModuleQuiz(quizModuleId, results)
    setQuizOpen(false); setQuizModuleId(null)
  }

  const handleFinalTestSubmit = async (results: QuizResult[]) => {
    if (!user) return
    const score = results.filter(r => r.is_correct).length
    const total = results.length
    const pct = Math.round((score / total) * 100)
    const passed = pct >= 70
    await supabase.from('test_attempts').insert({ user_id: user.id, score: pct, passed })
    if (passed) {
      const certNumber = `KAM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`
      const { data: cert } = await supabase.from('certificates').insert({ user_id: user.id, certificate_number: certNumber }).select().single()
      if (cert) setCertificate(cert)
    }
    setHasTakenTest(true); setFinalTestOpen(false); await refresh()
  }

  const getProgressPercent = () => {
    if (modules.length === 0) return 0
    return Math.round((progress.filter(p => p.completed).length / modules.length) * 100)
  }

  const isModuleCompleted = (moduleId: number) => progress.some(p => p.module_id === moduleId && p.completed)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-kamarenya-dark mb-1">MOOC & Certification</h1>
        <p className="text-gray-500 text-sm">Parcours certifiant — ~4 heures de contenu</p>
      </div>

      <ProgressBar percent={getProgressPercent()} label="Votre progression" />

      {certificate && profile && (
        <div className="my-8">
          <h2 className="text-xl font-bold text-kamarenya-dark mb-4">🏅 Votre certificat</h2>
          <CertificateBadge certificate={certificate} userName={profile.prenom} userRegion={profile.region} userSector={profile.secteur} />
        </div>
      )}

      <h2 className="text-lg font-bold text-kamarenya-dark mb-4 mt-8">Module obligatoire</h2>
      <div className="space-y-3 mb-8">
        {modules.map(mod => {
          const completed = isModuleCompleted(mod.id)
          const isOpen = activeModule === mod.id
          return (
            <div key={mod.id} className={`bg-white border-2 rounded-xl overflow-hidden transition ${completed ? 'border-green-300' : 'border-gray-200'}`}>
              <button onClick={() => setActiveModule(isOpen ? null : mod.id)} className="w-full p-4 flex items-center gap-4 text-left">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${completed ? 'bg-green-100' : 'bg-gray-100'}`}>{completed ? '✅' : mod.icone}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">{mod.titre}</h3>
                  <p className="text-xs text-gray-500">{mod.duree_minutes} min • {mod.description}</p>
                </div>
                <span className="text-gray-400">{isOpen ? '▲' : '▼'}</span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <div className="py-3">
                    <div className="bg-gray-900 rounded-xl aspect-video flex items-center justify-center mb-3">
                      <p className="text-white text-xs">🎬 Lecteur vidéo : {mod.video_url}</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <button onClick={() => handleModuleComplete(mod.id)} disabled={completed} className={`px-4 py-2 rounded-lg font-semibold text-xs transition ${completed ? 'bg-green-100 text-green-700 cursor-default' : 'bg-kamarenya-green text-white hover:bg-kamarenya-light'}`}>
                        {completed ? '✓ Terminé' : 'Marquer comme terminé'}
                      </button>
                      <button onClick={() => openModuleQuiz(mod.id)} className="px-4 py-2 rounded-lg font-semibold text-xs bg-kamarenya-gold text-kamarenya-dark hover:bg-yellow-500 transition">📝 Quizz</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className={`rounded-2xl p-8 text-center transition ${allCompleted && !hasTakenTest ? 'bg-gradient-to-br from-kamarenya-gold to-yellow-500 text-kamarenya-dark shadow-xl' : certificate ? 'bg-green-50 border-2 border-green-300' : 'bg-gray-100 border-2 border-dashed border-gray-300 opacity-70'}`}>
        <div className="text-4xl mb-3">{certificate ? '🎓' : allCompleted && !hasTakenTest ? '🎯' : '🔒'}</div>
        <h3 className="text-lg font-bold mb-2">{certificate ? 'Vous êtes certifié !' : 'Test Final de Certification'}</h3>
        <p className="text-sm mb-4 max-w-md mx-auto">{certificate ? 'Félicitations, vous faites partie de la communauté Kamarenya certifiée.' : allCompleted && !hasTakenTest ? '15 questions, 60 min, 70% pour réussir.' : 'Terminez tous les modules pour débloquer le test.'}</p>
        {allCompleted && !hasTakenTest && !certificate && (
          <button onClick={() => setFinalTestOpen(true)} className="bg-kamarenya-dark text-white font-bold px-6 py-2.5 rounded-xl hover:bg-gray-900 transition text-sm">Commencer le test final →</button>
        )}
      </div>

      {quizOpen && quizModuleId !== null && (
        <QuizModal isOpen={quizOpen} onClose={() => { setQuizOpen(false); setQuizModuleId(null) }} questions={getModuleQuestions(quizModuleId)} moduleTitle={modules.find(m => m.id === quizModuleId)?.titre || ''} onSubmit={handleModuleQuizSubmit} />
      )}
      {finalTestOpen && (
        <QuizModal isOpen={finalTestOpen} onClose={() => setFinalTestOpen(false)} questions={getFinalTestQuestions()} moduleTitle="Test Final" onSubmit={handleFinalTestSubmit} isFinalTest timeLimitMinutes={60} />
      )}
    </div>
  )
}
