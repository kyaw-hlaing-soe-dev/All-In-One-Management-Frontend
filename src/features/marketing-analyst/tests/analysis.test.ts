import { afterEach, expect, it, vi } from 'vitest'
import { analystApi } from '../api/marketing-analyst.api'
import { analystKeys } from '../api/marketing-analyst.keys'
import { makeReport } from '../mocks/analysis.mock'
import { categories, reportSchema, requestSchema, validSource } from '../schemas/analysis.schema'
import type { AnalysisRequest } from '../types/analysis.types'
import { compactCount, averageRate, videoRate } from '../utils/engagement'

const request: AnalysisRequest = {
  category: 'fashion',
  products: 'တီရှပ်',
  period: '30',
  objective: 'all',
  urls: '',
  profiles: '',
  notes: '',
  keywords: '',
}
const createdAt = '2026-12-14T01:00:00.000Z'
afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
})

it.each(categories)('links every %s finding to available dated evidence', (category) => {
  const report = reportSchema.parse(
    makeReport('a', 'example', { ...request, category, period: '7' }, createdAt),
  )
  expect(report.recommendations).toHaveLength(3)
  for (const video of report.videos) {
    expect(video.url).toBeNull()
    expect(video.source).toBe('demo')
    expect(Date.parse(createdAt) - Date.parse(video.publishedAt!)).toBeLessThan(7 * 86400000)
  }
  for (const row of [
    ...report.customers,
    ...report.trends,
    ...report.competitors,
    ...report.recommendations,
  ]) {
    expect(row.evidence.length).toBeGreaterThan(0)
  }
  report.recommendations[0].evidence = ['missing']
  expect(reportSchema.safeParse(report).success).toBe(false)
})

it('preserves an owner link without assigning observations or engagement', () => {
  // Structural test input only. Never fetch or display this test fixture in demo data.
  const urls = new URL('/@fixture/video/123?lang=my', 'https://www.tiktok.com').href
  const report = reportSchema.parse(makeReport('a', 'id', { ...request, urls }, createdAt))
  const [video] = report.references
  expect(video).toMatchObject({
    source: 'user',
    url: urls,
    observations: [],
    metrics: { views: null, engagement: null },
  })
  expect(averageRate([video])).toBeNull()
  expect(report.limitations.partial).toBe(true)
  report.recommendations[0].evidence = [video.id]
  expect(reportSchema.safeParse(report).success).toBe(false)
  expect(validSource('javascript:alert(1)')).toBe(false)
  expect(validSource('https://www.tiktok.com.example.org/@shop', true)).toBe(false)
  expect(requestSchema.safeParse({ ...request, products: ' , ' }).success).toBe(false)
})

it('isolates in-flight jobs, reports, bookmarks and cache keys by shop', async () => {
  vi.useFakeTimers()
  const signal = new AbortController().signal
  const job = await analystApi.start('a', request)
  expect(job.status).toBe('PENDING')
  expect(analystKeys.job('a', job.id)).not.toEqual(analystKeys.job('b', job.id))
  expect((await analystApi.poll('b', job.id, signal)).status).toBe('FAILED')
  expect((await analystApi.poll('a', job.id, signal)).status).toBe('RESEARCHING')
  vi.advanceTimersByTime(1100)
  expect((await analystApi.poll('a', job.id, signal)).status).toBe('ANALYZING')
  vi.advanceTimersByTime(1500)
  const { report } = await analystApi.poll('a', job.id, signal)
  if (!report) throw new Error('Missing report')
  await analystApi.change('a', { type: 'save', report })
  await analystApi.change('a', {
    type: 'bookmark',
    saved: true,
    id: report.id,
    video: report.videos[0],
  })
  await expect(analystApi.change('b', { type: 'save', report })).rejects.toThrow()
  expect(await analystApi.library('b')).toEqual({ saved: [], reports: [] })
  expect((await analystApi.library('a')).saved).toHaveLength(1)
})

it('rejects corrupted data without overwriting existing reports', async () => {
  const key = 'ordexa:demo:analyst:v1:a'
  localStorage.setItem(key, 'invalid')
  await expect(analystApi.library('a')).rejects.toThrow()
  await expect(analystApi.change('a', { type: 'delete', id: 'x' })).rejects.toThrow()
  expect(localStorage.getItem(key)).toBe('invalid')
})

it('keeps zero views out of engagement and formats compact view counts', () => {
  const [clip] = makeReport('a', 'id', request, createdAt).videos
  clip.metrics.views = 0
  expect(videoRate(clip)).toBeNull()
  expect(averageRate([clip])).toBeNull()
  expect(compactCount(25400)).toBe('25.4K')
  expect(compactCount(0)).toBe('0')
  expect(compactCount(null)).toBe('—')
})
