import { useState } from 'react'
import { CircleHelp, Clapperboard, Play, FileText } from 'lucide-react'
import { DemoPoster } from './demo-poster'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/shared/components/ui/tooltip'
import { useCopy } from '../hooks/use-analyst'
import type { ResearchVideo } from '../types/analysis.types'

export function VideoPoster({ video, width = 'w-20' }: { video: ResearchVideo; width?: string }) {
  const [failedUrl, setFailedUrl] = useState<string>()
  return (
    <span
      aria-hidden
      className={
        'relative isolate grid aspect-[9/16] shrink-0 self-start place-items-center overflow-hidden rounded-ds-md bg-surface-shell text-muted-text ' +
        width
      }
    >
      {video.thumbnail && video.thumbnail !== failedUrl ? (
        <img
          className="absolute inset-0 size-full object-cover"
          src={video.thumbnail}
          loading="lazy"
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailedUrl(video.thumbnail)}
        />
      ) : video.source === 'demo' ? (
        <DemoPoster video={video} />
      ) : (
        <Clapperboard className="w-1/2 h-auto" />
      )}
      <span className="absolute bottom-[5%] grid aspect-square w-[30%] place-items-center rounded-full bg-text-primary/70 text-on-brand">
        {video.url ? (
          <Play className="ml-[5%] h-auto w-1/2" fill="currentColor" />
        ) : (
          <FileText className="h-auto w-1/2" />
        )}
      </span>
    </span>
  )
}
export function EngagementHelp() {
  const { t } = useCopy()
  return (
    <Tooltip>
      <TooltipTrigger
        type="button"
        className="inline-flex align-middle text-muted-text"
        aria-label={t('metricHelp')}
      >
        <CircleHelp size={15} />
      </TooltipTrigger>
      <TooltipContent className="max-w-64 text-sm leading-7">{t('metricHelp')}</TooltipContent>
    </Tooltip>
  )
}
