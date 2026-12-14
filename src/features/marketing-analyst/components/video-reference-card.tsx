import { Card } from '@/shared/components/ui/card'
import { Eye, ExternalLink } from 'lucide-react'
import { useCopy } from '../hooks/use-analyst'
import { compactCount } from '../utils/engagement'
import { VideoDetail, VideoBookmark, type VideoProps } from './video-detail'
import { VideoPoster } from './video-preview'

export function VideoReferenceCard({
  variant = 'full',
  ...props
}: VideoProps & { variant?: 'full' | 'compact' | 'featured' }) {
  const { video } = props
  const { t, lang } = useCopy()
  const grid = variant === 'full'
  const { views } = video.metrics
  const Container = grid ? Card : 'div'
  return (
    <Container className={grid ? 'analyst-film' : 'analyst-clip'}>
      <VideoDetail {...props}>
        <button
          type="button"
          title={t('inspect')}
          className="group rounded-ds-md text-left font-normal"
        >
          <VideoPoster
            video={video}
            width={grid ? 'w-full rounded-b-none' : variant === 'featured' ? 'w-16' : 'w-12'}
          />
          <span className="min-w-0 space-y-1 text-caption text-muted-text">
            {variant !== 'featured' && <span className="block">{t('source_' + video.source)}</span>}
            <span className="block text-sm font-bold text-text-primary group-hover:underline">
              {video.title[lang]}
            </span>
            <span className="flex flex-wrap items-center gap-x-2">
              {video.source !== 'user' && <span>{video.creator}</span>}
              {views !== null && (
                <span
                  className="inline-flex items-center gap-1 tabular-nums"
                  title={views.toLocaleString(lang)}
                >
                  <Eye size={14} />
                  {compactCount(views)}
                  <span className="sr-only">{t('views')}</span>
                </span>
              )}
            </span>
            {variant === 'featured' && video.presentation && (
              <span className="block">{video.presentation[lang]}</span>
            )}
            <span className="block font-medium text-brand group-hover:underline">
              {t('inspect')}
            </span>
          </span>
        </button>
      </VideoDetail>
      <VideoBookmark {...props} compact />
      {video.url && (
        <a
          className="col-span-full inline-flex min-h-control px-2 items-center gap-2 text-sm underline"
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={14} />
          {t('watch')}
        </a>
      )}
    </Container>
  )
}
