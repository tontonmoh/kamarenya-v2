export interface Question {
  id: number
  module_id: number | null
  question: string
  options: string[]
  correct_index: number
}

export interface QuizResult {
  question_id: number
  selected_index: number
  is_correct: boolean
}

export interface ModuleProgress {
  module_id: number
  completed: boolean
  quiz_score: number | null
}

export interface Certificate {
  id: string
  certificate_number: string
  issued_at: string
}

export interface Profile {
  id: string
  prenom: string
  genre: string
  tranche_age: string
  secteur: string
  region: string
  role: string
}

export interface Module {
  id: number
  titre: string
  description: string
  ordre: number
  video_url: string
  duree_minutes: number
  icone: string
}

export interface Testimonial {
  id: string
  region: string
  type_violence: string
  format: string
  content_url: string
  prenom: string | null
  is_anonymized: boolean
  status: string
}
