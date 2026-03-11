export interface EntropyResult {
  bits: number
  label: string
}

export interface ZxcvbnResult {
  score: number
  crack_time_display: string
  warning: string
  patterns_found: string[]
}

export interface AnalysisResult {
  entropy: EntropyResult
  zxcvbn: ZxcvbnResult
  composite_score: number
  composite_label: string
  suggestions: string[]
}

export interface BreachResult {
  found: boolean
  count: number
}
