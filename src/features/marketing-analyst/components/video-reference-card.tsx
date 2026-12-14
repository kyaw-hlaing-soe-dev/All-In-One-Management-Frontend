import { Eye } from 'lucide-react'
import { Card } from '@/shared/components/ui/card'
import { useCopy } from '../hooks/use-analyst'
import { compactCount, percent, videoRate } from '../utils/engagement'
import { VideoDetail, VideoActions, type VideoProps } from './video-detail'
import { VideoPoster, EngagementHelp } from './video-preview'

export function VideoReferenceCard({
  variant = 'full',
  ...props
}: VideoProps & { variant?: 'compact' | 'featured' | 'full' }) {
  const { video } = props
  const { t, lang } = useCopy()
  const { views } = video.metrics
  const featured = variant === 'featured'
  if (variant !== 'full')
    return (
      <VideoDetail {...props}>
        <button
          type="button"
          title={video.title[lang]}
          className="flex min-w-0 items-center gap-2 rounded-ds-md text-left hover:bg-surface-shell hover:underline"
        >
          <VideoPoster video={video} width={featured ? 'w-14 sm:w-20' : 'w-10'} />
          <span className="min-w-0 text-[13px]">
            {!featured && (
              <span className="block text-[13px] text-muted-text">
                {t(video.source === 'demo' ? 'label' : 'source_' + video.source)}
              </span>
            )}
            <span className={featured ? undefined : 'line-clamp-2'}>{video.title[lang]}</span>
          </span>
        </button>
      </VideoDetail>
    )
  const preview = (
    <VideoDetail {...props}>
      <button
        type="button"
        className="group flex w-full min-w-0 items-start gap-3 rounded-ds-md text-left hover:bg-surface-shell hover:underline"
      >
        <VideoPoster video={video} width="w-24" />
        <span className="min-w-0 flex-1 space-y-1 text-[13px] leading-relaxed">
          <span className="block text-muted-text">{t('source_' + video.source)}</span>
          <strong className="block text-sm group-hover:text-brand">{video.title[lang]}</strong>
          <span className="block text-muted-text">
            {video.creator} · {video.format[lang]}
          </span>
          <span
            className="flex flex-wrap items-center gap-1 tabular-nums"
            title={views?.toLocaleString(lang)}
          >
            <Eye size={14} />
            {compactCount(views)}
            <span className="sr-only">{t('views')}</span>
            {videoRate(video) !== null && (
              <span className="ml-1 text-success">
                {percent(videoRate(video))} {t('engagement')}
              </span>
            )}
          </span>

          <span className="block font-medium text-brand group-hover:underline">{t('inspect')}</span>
        </span>
      </button>
    </VideoDetail>
  )

  return (
    <Card className="flex min-w-0 flex-col gap-3 p-4 transition-shadow hover:shadow-sm">
      {preview}
      <p className="text-muted-text">{video.interpretation?.[lang] ?? video.relevance[lang]}</p>
      <div className="mt-auto flex items-center justify-between gap-1 border-t pt-2">
        <VideoActions {...props} compact />
        <EngagementHelp />
      </div>
    </Card>
  )
}
