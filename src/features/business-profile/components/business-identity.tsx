import { Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import type { Profile } from '../schemas/business-profile.schema'

export function Logo({ name, logo }: Pick<Profile, 'name' | 'logo'>) {
  const first = new Intl.Segmenter('my').segment(name.trim())[Symbol.iterator]().next()
    .value?.segment
  return (
    <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-ds-lg border bg-surface-shell text-section font-bold">
      {logo ? (
        <img className="size-full object-contain" src={logo} alt="" />
      ) : (
        first?.toUpperCase() || <Store aria-hidden />
      )}
    </span>
  )
}

export function BusinessIdentity({ profile }: { profile: Profile }) {
  const { t } = useTranslation('analyst')
  return (
    <WorkspaceCard contentClassName="flex items-center gap-panel">
      <Logo {...profile} />
      <div className="min-w-0 wrap-anywhere">
        <h2 className="type-section font-bold">{profile.name}</h2>
        <p className="type-secondary">
          {[t(profile.category), profile.city].filter(Boolean).join(' · ')}
        </p>
      </div>
    </WorkspaceCard>
  )
}
