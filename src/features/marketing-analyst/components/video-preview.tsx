import { useState } from 'react'
import {
  CircleHelp,
  Clapperboard,
  ClipboardList,
  Heart,
  Milk,
  Package,
  Play,
  Shirt,
  Smartphone,
  Soup,
  Tag,
  Truck,
} from 'lucide-react'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/shared/components/ui/tooltip'
import { useCopy } from '../hooks/use-analyst'
import type { ResearchVideo } from '../types/analysis.types'

const styles = [
  ['bg-violet-100 text-violet-700', 'bg-indigo-100 text-indigo-800'],
  ['bg-orange-100 text-orange-800', 'bg-rose-100 text-rose-800'],
  ['bg-teal-100 text-teal-800', 'bg-sky-100 text-sky-800'],
  ['bg-amber-100 text-amber-800', 'bg-stone-200 text-stone-800'],
]
const icons = { Tag, Truck, ClipboardList, Milk, Shirt, Soup, Smartphone, Package, Clapperboard }
function illustration(video: ResearchVideo): keyof typeof icons {
  const format = video.format.en
  if (/price|pack[s]$/i.test(format)) return 'Tag'
  if (format.includes('Delivery')) return 'Truck'
  if (format.includes('Stock')) return 'ClipboardList'
  if (video.tags.includes('#beauty')) return 'Milk'
  if (video.tags.includes('#fashion')) return 'Shirt'
  if (video.tags.includes('#food')) return 'Soup'
  if (video.tags.includes('#electronics')) return 'Smartphone'
  return video.source === 'demo' ? 'Package' : 'Clapperboard'
}

export function VideoPoster({ video, width = 'w-20' }: { video: ResearchVideo; width?: string }) {
  const [failed, setFailed] = useState(false)
  const index = /^V[0-9]+$/.test(video.id) ? Number(video.id.slice(-2)) || 1 : 1
  const Icon = icons[illustration(video)]
  const color =
    video.source === 'demo'
      ? styles[Math.floor((index - 1) / 2) % styles.length][index % 2]
      : 'bg-surface-shell text-muted-text'
  return (
    <span
      aria-hidden
      className={
        'relative isolate grid aspect-[9/16] shrink-0 self-start place-items-center overflow-hidden rounded-ds-md ' +
        width +
        ' ' +
        color
      }
    >
      {video.thumbnail && !failed ? (
        <img
          className="absolute inset-0 size-full object-cover"
          src={video.thumbnail}
          loading="lazy"
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <span className="absolute -right-1/3 -top-[10%] aspect-square w-[120%] rounded-full bg-white/50" />
          <span className="absolute -left-1/4 bottom-0 aspect-square w-full rounded-full bg-current opacity-10" />
          <Icon
            className={
              'relative h-auto w-[68%] drop-shadow-sm ' + (index % 2 ? '-rotate-12' : 'rotate-12')
            }
            fill="white"
            strokeWidth={1.4}
          />
          <Heart className="absolute top-[8%] right-[12%] h-auto w-[18%]" fill="currentColor" />
        </>
      )}
      <span className="absolute bottom-[9%] grid aspect-square w-[36%] place-items-center rounded-full bg-black/70 text-white">
        <Play className="ml-[5%] h-auto w-1/2" fill="currentColor" />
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
