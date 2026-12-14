import { useState, type ReactNode } from 'react'
import { Bookmark, Copy, ExternalLink } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { formatYangonDate } from '@/shared/lib/date'
import { useCopy, useReports } from '../hooks/use-analyst'
import type { ResearchVideo } from '../types/analysis.types'
import { VideoPoster, EngagementHelp } from './video-preview'
import { percent, videoRate } from '../utils/engagement'

export interface VideoProps {
  video: ResearchVideo
  reportId: string
}
function VideoMetrics({ video: v }: { video: ResearchVideo }) {
  const { t, lang } = useCopy()
  return (
    <details>
      <summary className="py-2">
        {t('views')} {v.metrics.views?.toLocaleString(lang) ?? '—'} · {t('engagement')}{' '}
        {percent(videoRate(v))}
      </summary>
      <dl className="flex flex-wrap justify-between gap-2 border-y py-3 text-caption tabular-nums">
        {(['views', 'likes', 'comments', 'shares', 'engagement'] as const).map((k) => (
          <div key={k}>
            <dt className="text-muted-text">
              {t(k)} {k === 'engagement' && <EngagementHelp />}
            </dt>
            <dd className="font-semibold">
              {k === 'engagement'
                ? percent(videoRate(v))
                : (v.metrics[k]?.toLocaleString(lang) ?? '—')}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-caption text-muted-text">
        <span>
          {t('published')} {v.publishedAt ? formatYangonDate(v.publishedAt, lang) : '—'}
        </span>
        <span>
          {t('collected')}{' '}
          {v.metrics.collectedAt ? formatYangonDate(v.metrics.collectedAt, lang) : '—'}
        </span>
      </div>
    </details>
  )
}

export function VideoActions({
  video,
  reportId,
  compact = false,
}: VideoProps & { compact?: boolean }) {
  const { t } = useCopy()
  const { library, change } = useReports()
  const [feedback, setFeedback] = useState('')
  const saved = library.saved.some((s) => s.reportId === reportId && s.video.id === video.id)
  async function copy() {
    if (!video.url) return
    try {
      await navigator.clipboard.writeText(video.url)
      setFeedback('copied')
    } catch {
      setFeedback('copyFailed')
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {video.url ? (
        <Button asChild variant={compact ? 'outline' : 'default'} title={t('watch')}>
          <a href={video.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={15} />
            <span>{t('watch')}</span>
          </a>
        </Button>
      ) : (
        !compact && (
          <div className="space-y-1">
            <Button variant="outline" title={t('watch')} disabled>
              <ExternalLink size={15} />
              <span>{t('watch')}</span>
            </Button>
            <p className="text-caption text-muted-text">{t('noOriginal')}</p>
          </div>
        )
      )}
      <Button
        variant="secondary"
        title={t(saved ? 'unsave' : 'saveVideo')}
        disabled={change.isPending}
        aria-pressed={saved}
        onClick={() => change.mutate({ type: 'bookmark', id: reportId, video, saved: !saved })}
      >
        <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
        <span>{t(saved ? 'unsave' : 'saveVideo')}</span>
      </Button>
      {video.url && (
        <Button title={t('copy')} variant="ghost" disabled={!video.url} onClick={copy}>
          <Copy size={15} />
          <span>{t('copy')}</span>
        </Button>
      )}
      {feedback && <span role="status">{t(feedback)}</span>}
      {change.isError && <span role="alert">{t('write')}</span>}
    </div>
  )
}

export function VideoDetail({
  video: v,
  reportId,
  children,
}: VideoProps & { children: ReactNode }) {
  const { t, lang } = useCopy()
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="analyst top-0 left-auto right-0 h-dvh max-h-dvh overflow-hidden w-full max-w-xl translate-x-0 translate-y-0 grid-rows-[auto_minmax(0,1fr)] gap-0 rounded-none p-0 text-sm [overflow-wrap:anywhere]">
        <header className="max-h-[40dvh] overflow-y-auto border-b p-panel pr-14">
          <DialogTitle>{v.title[lang]}</DialogTitle>
          <DialogDescription className="mt-1">
            {t('source_' + v.source)}
            {v.source !== 'user' && <> · {v.creator}</>}
          </DialogDescription>
        </header>
        <div className="space-y-6 overflow-y-auto overscroll-contain p-panel">
          <div className="flex items-start gap-4">
            <VideoPoster video={v} width="w-20 sm:w-24" />
            <div className="min-w-0 space-y-2">
              {v.source !== 'user' && <h3 className="type-card">{v.format[lang]}</h3>}
              {v.presentation && <p className="type-secondary">{v.presentation[lang]}</p>}
              {v.adaptation && (
                <div className="space-y-1">
                  <h3 className="font-semibold">{t('idea')}</h3>
                  <p>{v.adaptation[lang]}</p>
                </div>
              )}
              {v.url && (
                <a
                  className="block break-all underline"
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {v.url}
                </a>
              )}
              {v.source === 'user' && <p>{v.relevance[lang]}</p>}
            </div>
          </div>
          <VideoActions reportId={reportId} video={v} />
          {v.source !== 'user' && (
            <>
              <section className="space-y-2 rounded-ds-md bg-surface-shell p-4">
                <h3 className="font-semibold">
                  {t(v.source === 'demo' ? 'simulated' : 'interpret')}
                </h3>
                {v.interpretation && <p>{v.interpretation[lang]}</p>}
                <p>{v.relevance[lang]}</p>
              </section>
              {v.observations.length > 0 && (
                <section>
                  <h3 className="font-semibold">
                    {t(v.source === 'demo' ? 'demoComments' : 'comments')}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {v.observations.map((comment, index) => (
                      <blockquote className="border-l-2 pl-3" key={index}>
                        “{comment}”
                      </blockquote>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
          <div className="divide-y border-y">
            <VideoMetrics video={v} />
            {v.source !== 'user' && (
              <details>
                <summary className="py-3">{t('structure')}</summary>
                <dl className="space-y-3 pb-3">
                  {(['hook', 'technique', 'cta'] as const).map(
                    (key) =>
                      v[key] && (
                        <div key={key}>
                          <dt className="font-semibold">{t(key)}</dt>
                          <dd>{v[key][lang]}</dd>
                        </div>
                      ),
                  )}
                  <div>
                    <dt className="font-semibold">{t('caption')}</dt>
                    <dd>
                      {v.title[lang]} {v.tags}
                    </dd>
                  </div>
                </dl>
              </details>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
