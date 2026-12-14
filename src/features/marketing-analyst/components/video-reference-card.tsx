import { Eye } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { useCopy } from '../hooks/use-analyst'
import { compactCount, percent, videoRate } from '../utils/engagement'
import { VideoDetail, VideoActions, type VideoProps } from './video-detail'
import { VideoPoster } from './video-preview'

export function VideoReferenceCard({
  variant = 'full',
  ...props
}: VideoProps & { variant?: 'compact' | 'featured' | 'full' }) {
  const { video } = props
  const { t, lang } = useCopy()
  const { views } = video.metrics
  const compact = variant !== 'full'
  const rate = videoRate(video)
  const width = variant === 'full' ? 'w-28' : variant === 'featured' ? 'w-16' : 'w-12'
  const preview = (
    <VideoDetail {...props}>
      <button
        type="button"
        title={t('inspect')}
        className="group flex w-full min-w-0 items-center gap-3 rounded-ds-md text-left font-normal hover:bg-surface-shell"
      >
        <VideoPoster video={video} width={width} />
        <span className="min-w-0 flex-1 space-y-1 text-caption text-muted-text">
          {variant !== 'featured' && <span className="block">{t('source_' + video.source)}</span>}
          <span className="block text-sm font-semibold text-text-primary group-hover:underline">
            {video.title[lang]}
          </span>
          {video.source !== 'user' && <span className="block">{video.creator}</span>}
          {!compact && <span className="block">{video.format[lang]}</span>}
          {views !== null && (
            <span
              className="flex flex-wrap items-center gap-x-1 tabular-nums"
              title={views.toLocaleString(lang)}
            >
              <Eye size={14} aria-hidden />
              {compactCount(views)}
              <span className="sr-only">{t('views')}</span>
              {rate !== null && (
                <span className="ml-1">
                  {percent(rate)} {t('engagement')}
                </span>
              )}
            </span>
          )}
          {variant !== 'compact' && (
            <span className="block font-medium text-brand group-hover:underline">
              {t('inspect')}
            </span>
          )}
        </span>
      </button>
    </VideoDetail>
  )
  if (compact) return preview
  return (
    <Card className="flex min-w-0 flex-col gap-3 p-4">
      {preview}
      <p className="type-secondary">{video.interpretation?.[lang] ?? video.relevance[lang]}</p>
      <div className="mt-auto border-t pt-2">
        <VideoActions {...props} compact />
      </div>
    </Card>
  )
}
