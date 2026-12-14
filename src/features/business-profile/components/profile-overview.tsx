import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { contacts, platforms, socialUrl, type Profile } from '../schemas/business-profile.schema'
import { BusinessIdentity } from './business-identity'

export function ProfileOverview({ profile }: { profile: Profile }) {
  const { t } = useTranslation('business')
  const contact = contacts.filter((key) => profile[key])
  const links = platforms.filter((key) => profile[key])
  const products = profile.products.map((item) => item.name).join(', ')
  return (
    <div className="space-y-panel wrap-anywhere">
      <BusinessIdentity profile={profile} />
      <div className="grid gap-panel @2xl:grid-cols-2">
        {(products || profile.description) && (
          <WorkspaceCard className="only:col-span-full" contentClassName="space-y-3">
            <h2 className="type-subsection font-bold">{t('info')}</h2>
            {products && (
              <dl>
                <dt className="type-secondary">{t('products')}</dt>
                <dd>{products}</dd>
              </dl>
            )}
            {profile.description && <p className="whitespace-pre-line">{profile.description}</p>}
          </WorkspaceCard>
        )}
        {contact.length > 0 && (
          <WorkspaceCard className="only:col-span-full">
            <h2 className="type-subsection mb-3 font-bold">{t('contact')}</h2>
            <dl className="space-y-3">
              {contact.map((key) => (
                <div key={key}>
                  <dt className="type-secondary">{t(key)}</dt>
                  <dd className="whitespace-pre-line">{profile[key]}</dd>
                </div>
              ))}
            </dl>
          </WorkspaceCard>
        )}
      </div>
      {links.length > 0 && (
        <WorkspaceCard>
          <h2 className="type-subsection mb-2 font-bold">{t('social')}</h2>
          <ul className="divide-y">
            {links.map((key) => (
              <li key={key}>
                <a
                  href={socialUrl(profile[key])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-control items-center justify-between gap-3 py-2 hover:underline"
                >
                  <span>
                    <strong className="block capitalize">
                      {key === 'tiktok' ? 'TikTok' : key}
                    </strong>
                    {profile[key]}
                  </span>
                  <ExternalLink aria-hidden size={16} className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </WorkspaceCard>
      )}
    </div>
  )
}
