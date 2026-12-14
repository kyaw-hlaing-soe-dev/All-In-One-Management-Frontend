import type { ResearchVideo } from '../types/analysis.types'
export function averageRate(videos: ResearchVideo[]) {
  const rates = videos.map(videoRate).filter((x) => x !== null)
  return rates.length
    ? Math.round((rates.reduce((a, b) => a + b, 0) * 10) / rates.length) / 10
    : null
}
export function percent(n: number | null) {
  return n === null ? '—' : n + '%'
}

export function videoRate({ metrics }: ResearchVideo) {
  return metrics.views ? metrics.engagement : null
}
const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
export function compactCount(n: number | null) {
  return n === null ? '—' : compact.format(n)
}
