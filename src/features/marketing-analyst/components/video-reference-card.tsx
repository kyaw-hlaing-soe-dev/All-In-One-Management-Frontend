import { Eye, ExternalLink } from 'lucide-react'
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
          {variant === 'featured' && video.presentation && (
            <span className="block">{video.presentation[lang]}</span>
          )}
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
  if (compact)
    return video.url ? (
      <div className="min-w-0">
        {preview}
        <a
          className="inline-flex min-h-control items-center gap-2 text-sm underline"
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={14} />
          {t('watch')}
        </a>
      </div>
    ) : (
      preview
    )
  return (
    <article className="flex min-w-0 flex-col gap-2 border-b pb-4">
      {preview}

      <div className="mt-auto">
        <VideoActions {...props} compact />
      </div>
    </article>
  )
}
