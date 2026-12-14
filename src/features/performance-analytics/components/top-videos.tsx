import { useState } from 'react'
import { ChevronRight, Video as VideoIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { formatWorkspaceDate } from '@/shared/lib/date'
import type { Language } from '@/shared/types/common.types'
import { metrics, sorts, type Video, type Sort } from '../types/performance.types'
import { Selector } from './selector'

function sourceUrl(value?: string) {
  if (!value || !URL.canParse(value)) return
  const url = new URL(value)
  if (url.protocol !== 'https:' || url.username || url.password) return
  if (
    ['vm.tiktok.com', 'vt.tiktok.com'].includes(url.hostname) &&
    /^\/[\w-]+\/?$/.test(url.pathname)
  )
    return url.href
  if (
    ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'].includes(url.hostname) &&
    /^\/(?:@[^/]+\/video\/\d+|t\/[\w-]+)\/?$/.test(url.pathname)
  )
    return url.href
}

function Thumbnail({ video }: { video: Video }) {
  const [failed, setFailed] = useState(false)
  return (
    <span className="grid aspect-[9/16] w-full place-items-center overflow-hidden rounded-ds-sm bg-surface-shell text-muted-text">
      {video.thumbnail && !failed ? (
        <img
          alt=""
          className="h-full w-full object-cover"
          src={video.thumbnail}
          onError={() => setFailed(true)}
        />
      ) : (
        <VideoIcon aria-hidden size={18} />
      )}
    </span>
  )
}

export function VideoDetails({ video, lang }: { video: Video; lang: Language }) {
  const { t } = useTranslation('performance')
  const url = sourceUrl(video.url)
  const date = formatWorkspaceDate(video.publishedAt, lang)
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={t('details') + ' · ' + video.title}
          className="flex w-full items-center gap-3 rounded-ds-sm py-3 text-left hover:bg-row-hover"
        >
          <span className="w-10 shrink-0">
            <Thumbnail video={video} />
          </span>
          <span className="min-w-0 flex-1 wrap-anywhere">
            <span className="block font-semibold">{video.title}</span>
            <span className="type-secondary block">{date}</span>
            <span className="mt-1 flex flex-wrap gap-x-3 text-caption text-text-secondary @2xl:hidden">
              {metrics.slice(0, 3).map((key) => (
                <span key={key}>
                  {t(key)} {video[key]?.toLocaleString('en-US') ?? '—'}
                </span>
              ))}
            </span>
          </span>
          {metrics.slice(0, 3).map((key) => (
            <span className="hidden w-24 text-right tabular-nums @2xl:block" key={key}>
              <span className="type-secondary block">{t(key)}</span>
              {video[key]?.toLocaleString('en-US') ?? '—'}
            </span>
          ))}
          <ChevronRight aria-hidden className="shrink-0" size={16} />
        </button>
      </DialogTrigger>
      <DialogContent
        closeLabel={t('close')}
        className="top-0 right-0 left-auto h-dvh max-h-dvh w-full max-w-md translate-x-0 translate-y-0 content-start rounded-none sm:p-6"
      >
        <DialogTitle>{t('details')}</DialogTitle>
        <DialogDescription>
          {video.title} · {date}
        </DialogDescription>
        {video.thumbnail && (
          <div className="mx-auto w-32">
            <Thumbnail video={video} />
          </div>
        )}
        {url && (
          <Button asChild>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {t('watch')}
            </a>
          </Button>
        )}
        <dl className="divide-y">
          {metrics.map((key) => (
            <div key={key} className="flex justify-between py-3">
              <dt>{t(key)}</dt>
              <dd className="font-semibold tabular-nums">
                {video[key]?.toLocaleString('en-US') ?? t('unavailable')}
              </dd>
            </div>
          ))}
        </dl>
        {video.observation && <p>{video.observation[lang]}</p>}
      </DialogContent>
    </Dialog>
  )
}

interface Props {
  videos: Video[]
  lang: Language
  sort: Sort
  onChange: (sort: Sort) => void
}
export function TopVideos({ videos, lang, sort, onChange }: Props) {
  const [all, setAll] = useState(false)
  const { t } = useTranslation('performance')
  const ranked = [...videos].sort((a, b) =>
    sort === 'newest'
      ? Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
      : (b[sort] ?? -1) - (a[sort] ?? -1),
  )
  return (
    <WorkspaceCard>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-subsection font-bold">{t('videos')}</h2>
        <Selector label={t('sort')} value={sort} options={sorts} onChange={onChange} />
      </div>
      <ol className="divide-y">
        {ranked.slice(0, all ? undefined : 5).map((video) => (
          <li key={video.id}>
            <VideoDetails video={video} lang={lang} />
          </li>
        ))}
      </ol>
      {videos.length > 5 && (
        <Button variant="link" className="w-full" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? t('less') : t('more', { count: videos.length })}
        </Button>
      )}
    </WorkspaceCard>
  )
}
