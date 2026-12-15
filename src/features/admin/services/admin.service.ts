import { actor, seed, usage } from '../mocks/data'
import {
  dataSchema,
  limitsSchema,
  settingsSchema,
  type AdminData,
  type AdminAuditLog,
  type AdminPermission,
  type Change,
  type AiUsageRecord,
} from '../types/admin'

export interface AdminService {
  read(): Promise<AdminData>
  change(command: Change): Promise<AdminData>
  usage(data: AdminData): AiUsageRecord[]
}
export const key = 'ordexa:admin:demo:v1'
export function allowed(data: AdminData, id: string, permission: AdminPermission) {
  const role = data.admins.find((a) => a.user === id)?.role
  return (
    !!role &&
    data.users.some((u) => u.id === id && u.active) &&
    (role === 'SUPER_ADMIN' ||
      permission === 'read' ||
      (role === 'SUPPORT_ADMIN' && permission === 'support'))
  )
}
function differences(before: object, after: object) {
  const changes: AdminAuditLog['changes'] = {}
  const flat = (value: object) =>
    Object.fromEntries(
      Object.entries(value).flatMap(([k, v]) =>
        k === 'defaults'
          ? Object.entries(v).map(([name, item]) => ['defaults.' + name, String(item)])
          : [[k, String(v)]],
      ),
    )
  const old = flat(before)
  for (const [k, v] of Object.entries(flat(after)))
    if (v !== old[k]) changes[k] = [old[k] ?? '—', String(v)]
  return changes
}
export function apply(data: AdminData, c: Change): AdminData {
  if (!allowed(data, actor, 'manage')) throw Error('denied')
  const d = c.type === 'reset' ? seed() : structuredClone(data)
  const target = 'id' in c ? c.id : 'platform'
  const shop = d.shops.find((s) => s.id === target)
  const user = d.users.find((s) => s.id === target)
  const admin = d.admins.find((a) => a.user === target)
  const log: AdminAuditLog = {
    id: crypto.randomUUID(),
    actor,
    target,
    kind: shop ? 'business' : user ? 'user' : 'platform',
    at: new Date().toISOString(),
    action: c.type,
    success: true,
    reason: '',
    changes: {},
  }
  if (target === actor) throw Error('self')
  switch (c.type) {
    case 'activate':
    case 'suspend': {
      const record = c.kind === 'business' ? shop : user
      if (!record || record.active !== (c.type === 'suspend')) throw Error('stale')
      log.reason = c.reason.trim()
      if (c.type === 'suspend' && !log.reason) throw Error('required')
      log.changes = differences(record, { active: !record.active })
      record.active = !record.active
      break
    }
    case 'grant':
    case 'role':
    case 'revoke': {
      if (!user || (c.type === 'grant' ? !!admin : !admin) || (!user.active && c.type !== 'revoke'))
        throw Error('stale')
      d.admins = d.admins.filter((a) => a.user !== target)
      if (c.type !== 'revoke') d.admins.push({ user: target, role: c.role })
      log.changes.role = [admin?.role ?? '—', c.type === 'revoke' ? '—' : c.role]
      break
    }
    case 'limits':
      if (!shop) throw Error('stale')
      log.changes = differences(shop.limits ?? d.settings.defaults, c.value)
      shop.limits = limitsSchema.parse(c.value)
      break
    case 'settings':
      log.changes = differences(d.settings, c.value)
      d.settings = settingsSchema.parse(c.value)
      break
    case 'reset':
      break
  }
  if (!d.admins.some((a) => a.role === 'SUPER_ADMIN' && allowed(d, a.user, 'manage')))
    throw Error('self')
  d.logs.unshift(log)
  return dataSchema.parse(d)
}
function read() {
  const saved = localStorage.getItem(key)
  if (saved === null) {
    const data = seed()
    localStorage.setItem(key, JSON.stringify(data))
    return data
  }
  return dataSchema.parse(JSON.parse(saved))
}
export const service: AdminService = {
  async read() {
    return read()
  },
  usage,
  async change(c) {
    const data = apply(c.type === 'reset' ? seed() : read(), c)
    localStorage.setItem(key, JSON.stringify(data))
    return data
  },
}
