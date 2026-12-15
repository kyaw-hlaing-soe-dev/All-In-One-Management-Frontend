import { afterEach, describe, expect, it } from 'vitest'
import { actor, day, seed, usage } from '../mocks/data'
import { allowed, apply, key, service } from '../services/admin.service'
import { totals } from '../services/metrics'
import { limitsSchema } from '../types/admin'
describe('admin demo', () => {
  afterEach(() => localStorage.removeItem(key))
  it('keeps platform roles separate from business membership', () => {
    const data = seed()
    expect(data.shops).toHaveLength(30)
    expect(data.users).toHaveLength(50)
    expect(allowed(data, 'u2', 'support')).toBe(true)
    expect(allowed(data, 'u2', 'manage')).toBe(false)
    expect(allowed(data, 'u3', 'support')).toBe(false)
    const id = data.shops[0].owner
    expect(allowed(data, id, 'read')).toBe(false)
    const granted = apply(data, { type: 'grant', id, role: 'VIEWER' })
    expect(allowed(granted, id, 'read')).toBe(true)
    expect(granted.members).toEqual(data.members)
    expect(() => apply(data, { type: 'revoke', id: actor })).toThrow('self')
    expect(() => apply(data, { type: 'role', id: actor, role: 'VIEWER' })).toThrow('self')
  })
  it('requires reasons, rejects stale changes and records a before and after', () => {
    const data = seed()
    const command = { type: 'suspend', kind: 'user', id: 'u2', reason: ' review ' } as const
    expect(() => apply(data, { ...command, reason: ' ' })).toThrow('required')
    expect(() => apply(data, { ...command, id: actor })).toThrow('self')
    const next = apply(data, command)
    expect(allowed(next, 'u2', 'read')).toBe(false)
    expect(data.users[1].active).toBe(true)
    expect(next.logs[0]).toMatchObject({
      actor,
      reason: 'review',
      changes: { active: ['true', 'false'] },
    })
    expect(() => apply(next, command)).toThrow('stale')
  })
  it('isolates demo changes and reset from shop storage', async () => {
    const other = 'test:tenant:cart'
    localStorage.setItem(other, 'kept')
    try {
      await service.change({ type: 'suspend', id: 'b1', kind: 'business', reason: 'Review' })
      expect((await service.read()).shops[0].active).toBe(false)
      await service.change({ type: 'reset' })
      expect((await service.read()).shops[0].active).toBe(true)
      expect(localStorage.getItem(other)).toBe('kept')
    } finally {
      localStorage.removeItem(other)
    }
  })
  it('validates limits, scopes overrides and handles missing costs', () => {
    const data = seed()
    const value = { ...data.settings.defaults, monthly: 88 }
    expect(limitsSchema.safeParse({ ...value, monthly: 0.5 }).success).toBe(false)
    const next = apply(data, { type: 'limits', id: 'b2', value })
    expect(next.shops[1].limits).toEqual(value)
    expect(next.settings).toEqual(data.settings)
    const now = new Date('2026-12-14T17:30:00Z')
    expect(day(now)).toBe('2026-12-15')
    const rows = usage(seed(now), now)
    expect([...new Set(rows.filter((r) => r.shop === 'b1').map((r) => r.day))]).toEqual([
      '2026-12-15',
      '2026-12-14',
    ])
    expect(totals([{ ...rows[0], cents: null }]).cost).toBe('—')
  })
})
