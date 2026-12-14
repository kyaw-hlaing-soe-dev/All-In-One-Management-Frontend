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
export function VideoInfo({ video: v }: { video: ResearchVideo }) {
  const { t, lang } = useCopy()
  return (
    <>
      <div className="flex gap-4">
        <VideoPoster video={v} width="w-24" />
        <div className="min-w-0 space-y-1">
          <strong>{v.title[lang]}</strong>
          <p>
            {v.creator} · {v.format[lang]}
          </p>
          <p className="text-[13px] text-muted-text">
            {t('published')} {v.publishedAt ? formatYangonDate(v.publishedAt, lang) : '—'}
          </p>
          <p className="text-[13px] text-muted-text">
            {t('collected')}{' '}
            {v.metrics.collectedAt ? formatYangonDate(v.metrics.collectedAt, lang) : '—'}
          </p>
          <strong className="text-[13px]">{t('source_' + v.source)}</strong>
        </div>
      </div>
      <dl className="flex flex-wrap justify-between gap-2 border-y py-3 text-[13px] tabular-nums">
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
    </>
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
    <div className={'flex flex-wrap items-center gap-1 ' + (compact ? 'analyst-actions' : '')}>
      {video.url ? (
        <Button asChild variant="outline" title={t('watch')}>
          <a href={video.url} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={15} />
            <span>{t('watch')}</span>
          </a>
        </Button>
      ) : (
        <Button variant="outline" title={t('watch')} disabled>
          <ExternalLink size={15} />
          <span>{t('watch')}</span>
        </Button>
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
      <Button title={t('copy')} variant="ghost" disabled={!video.url} onClick={copy}>
        <Copy size={15} />
        <span>{t('copy')}</span>
      </Button>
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
      <DialogContent className="analyst top-0 left-auto right-0 w-full max-w-xl h-dvh translate-x-0 translate-y-0 rounded-none overflow-y-auto text-sm [overflow-wrap:anywhere] content-start">
        <DialogTitle className="pr-8">{v.title[lang]}</DialogTitle>
        <DialogDescription>{t('source_' + v.source)}</DialogDescription>
        <VideoInfo video={v} />
        {v.source !== 'user' && (
          <dl className="space-y-3">
            <dt className="text-base font-semibold">{t('structure')}</dt>
            {(['hook', 'presentation', 'technique', 'cta'] as const).map(
              (key) =>
                v[key] && (
                  <div key={key}>
                    <dt className="font-medium">{t(key)}</dt>
                    <dd>{v[key][lang]}</dd>
                  </div>
                ),
            )}
            <dt className="font-medium">{t('caption')}</dt>
            <dd>
              {v.title[lang]} {v.tags}
            </dd>
            <dt className="font-medium">{t('comments')}</dt>
            <dd>{v.observations.join(' · ') || t('unknown')}</dd>
          </dl>
        )}
        <div className="space-y-2 rounded-ds-base bg-surface-shell p-4">
          {v.interpretation && (
            <>
              <strong>{t(v.source === 'demo' ? 'simulated' : 'interpret')}</strong>
              <p>{v.interpretation[lang]}</p>
            </>
          )}
          <p>{v.relevance[lang]}</p>
          {v.adaptation && <p>{v.adaptation[lang]}</p>}
        </div>
        <VideoActions reportId={reportId} video={v} />
      </DialogContent>
    </Dialog>
  )
}
