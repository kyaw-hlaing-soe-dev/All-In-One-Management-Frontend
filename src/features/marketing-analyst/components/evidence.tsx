import type { AnalysisReport, EvidenceReference } from '../types/analysis.types'
import { useCopy } from '../hooks/use-analyst'
import { VideoReferenceCard } from './video-reference-card'

interface EvidenceProps {
  report: AnalysisReport
  ids: EvidenceReference[]
  featured?: boolean
}

export function Evidence({ report, ids, featured = false }: EvidenceProps) {
  const { t } = useCopy()
  if (!ids.length) return <span>{t('suggestion')}</span>
  return (
    <div
      role="group"
      aria-label={t('evidence')}
      className={featured ? 'grid grid-cols-2 gap-3' : 'grid grid-cols-2 gap-2 border-t pt-3'}
    >
      {report.videos
        .filter((video) => ids.includes(video.id))
        .map((video) => (
          <VideoReferenceCard
            key={video.id}
            video={video}
            reportId={report.id}
            variant={featured ? 'featured' : 'compact'}
          />
        ))}
    </div>
  )
}
