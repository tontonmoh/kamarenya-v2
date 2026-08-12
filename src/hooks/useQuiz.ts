import { useState, useCallback, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Question, QuizResult, ModuleProgress } from '../types/quiz'

export function useQuiz(userId: string | undefined) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [progress, setProgress] = useState<ModuleProgress[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId) return
    loadData()
  }, [userId])

  const loadData = async () => {
    setLoading(true)
    const [{ data: qData }, { data: pData }] = await Promise.all([
      supabase.from('questions').select('*').order('id'),
      supabase.from('user_progress').select('module_id, completed_at, quiz_score').eq('user_id', userId)
    ])
    if (qData) setQuestions(qData)
    if (pData) setProgress(pData.map(p => ({ module_id: p.module_id, completed: !!p.completed_at, quiz_score: p.quiz_score })))
    setLoading(false)
  }

  const getModuleQuestions = useCallback((moduleId: number) => {
    return questions.filter(q => q.module_id === moduleId)
  }, [questions])

  const getFinalTestQuestions = useCallback(() => {
    return questions.filter(q => q.module_id === null)
  }, [questions])

  const submitModuleQuiz = async (moduleId: number, results: QuizResult[]) => {
    if (!userId) return 0
    const score = results.filter(r => r.is_correct).length
    const total = results.length
    const percentage = Math.round((score / total) * 100)
    await supabase.from('user_progress').upsert({ user_id: userId, module_id: moduleId, quiz_score: percentage, completed_at: new Date().toISOString() })
    await loadData()
    return percentage
  }

  const hasCompletedAllModules = useCallback(() => {
    const moduleQuestions = questions.filter(q => q.module_id !== null)
    const uniqueModules = [...new Set(moduleQuestions.map(q => q.module_id))]
    return uniqueModules.every(mid => progress.some(p => p.module_id === mid && p.completed))
  }, [questions, progress])

  const hasTakenFinalTest = useCallback(async () => {
    if (!userId) return false
    const { data } = await supabase.from('test_attempts').select('id').eq('user_id', userId).single()
    return !!data
  }, [userId])

  return { questions, progress, loading, getModuleQuestions, getFinalTestQuestions, submitModuleQuiz, hasCompletedAllModules, hasTakenFinalTest, refresh: loadData }
}
