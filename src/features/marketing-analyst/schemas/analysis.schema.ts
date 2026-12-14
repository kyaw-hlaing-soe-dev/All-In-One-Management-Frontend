import { z } from 'zod'

export const categories = ['fashion', 'beauty', 'food', 'electronics', 'home', 'other'] as const
export const objectives = ['all', 'content', 'customers', 'competitors'] as const
export const periods = ['7', '30', '90'] as const

export function splitLines(s: string) {
  return s
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
}
export function validSource(value: string, profile = false) {
  try {
    const url = new URL(value)
    if (
      !/^https:\/\//i.test(value) ||
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.port ||
      /[\s\\]/.test(value)
    )
      return false
    const { hostname, pathname: path } = url
    if (profile && /^(www\.|m\.)?facebook\.com$/.test(hostname)) return /^\/[\w.-]+\/?$/.test(path)
    if (!profile && /^(vm|vt)\.tiktok\.com$/.test(hostname)) return /^\/[\w-]+\/?$/.test(path)
    if (!/^(www\.|m\.)?tiktok\.com$/.test(hostname)) return false
    return profile
      ? /^\/@[\w.]+\/?$/.test(path)
      : /^\/(?:@[\w.]+\/video\/\d+|t\/[\w-]+)\/?$/.test(path)
  } catch {
    return false
  }
}

const linkList = (profile: boolean) =>
  z
    .string()
    .max(4000)
    .refine((s) => splitLines(s).every((u) => validSource(u, profile)))
export const requestSchema = z.object({
  category: z.enum(categories),
  products: z
    .string()
    .trim()
    .min(1)
    .max(180)
    .regex(/[^,၊\s]/),
  objective: z.enum(objectives),
  period: z.enum(periods),
  urls: linkList(false),
  profiles: linkList(true),
  keywords: z.string().trim().max(240),
  notes: z.string().trim().max(1000),
})
const localized = z.object({ en: z.string().min(1), my: z.string().min(1) })
const metric = z.int().nonnegative().nullable()
const rate = z.number().nonnegative().nullable()
const metrics = z.object({
  views: metric,
  likes: metric,
  comments: metric,
  shares: metric,
  engagement: rate,
  collectedAt: z.iso.datetime().nullable(),
})
const video = z
  .object({
    id: z.string().min(1),
    source: z.enum(['demo', 'verified', 'user']),
    url: z
      .string()
      .refine((v) => validSource(v))
      .nullable(),
    thumbnail: z.url({ protocol: /^https$/ }).optional(),
    title: localized,
    creator: z.string(),
    publishedAt: z.iso.datetime().nullable(),
    metrics,
    format: localized,
    hook: localized.nullable(),
    presentation: localized.nullable(),
    technique: localized.nullable(),
    cta: localized.nullable(),
    tags: z.string(),
    observations: z.array(z.string()),
    interpretation: localized.nullable(),
    relevance: localized,
    adaptation: localized.nullable(),
  })
  .refine((v) => (v.source === 'demo' ? v.url === null : v.url !== null))
const evidence = z.array(z.string()).min(1)
const insight = z.object({ evidence, discovery: localized, why: localized, action: localized })
const trend = insight.extend({ format: localized, engagement: rate })
const customer = insight.extend({
  comments: z.int().positive(),
  examples: z.array(z.string()).min(1),
})
const competitor = insight.extend({
  name: z.string(),
  profile: z
    .string()
    .refine((u) => validSource(u, true))
    .nullable(),
  formats: z.array(localized),
  engagement: rate,
  response: localized,
})
const recommendation = insight
  .extend({
    priority: z.int().positive(),
    idea: localized,
    effort: z.enum(['easy', 'medium']),
    basis: z.enum(['interpretation', 'hypothesis']),
    evidence: z.array(z.string()),
  })
  .refine((r) => r.basis === 'hypothesis' || r.evidence.length > 0)
const limitations = z.object({ partial: z.boolean(), description: localized })
export const titleSchema = z.string().trim().min(1).max(180)
export const reportSchema = z
  .object({
    id: z.string().min(1),
    businessId: z.string().min(1),
    title: titleSchema,
    createdAt: z.iso.datetime(),
    request: requestSchema,
    source: z.enum(['demo', 'verified']),
    summary: localized,
    limitations,
    videos: z.array(video),
    references: z.array(video),
    trends: z.array(trend),
    customers: z.array(customer),
    competitors: z.array(competitor),
    recommendations: z.array(recommendation).max(5),
  })
  .refine((r) => {
    const ids = new Set(r.videos.map((v) => v.id))
    return (
      r.videos.every((v) => v.source === r.source) &&
      r.references.every((v) => v.source === 'user') &&
      new Set([...r.videos, ...r.references].map((v) => v.id)).size ===
        r.videos.length + r.references.length &&
      [...r.trends, ...r.customers, ...r.competitors, ...r.recommendations].every((row) =>
        row.evidence.every((id) => ids.has(id)),
      )
    )
  })
export const jobSchema = z
  .object({
    id: z.string(),
    businessId: z.string(),
    status: z.enum(['PENDING', 'RESEARCHING', 'ANALYZING', 'COMPLETED', 'FAILED']),
    step: z.int().min(0).max(4),
    report: reportSchema.optional(),
  })
  .refine((j) => (j.status === 'COMPLETED' ? j.report?.businessId === j.businessId : !j.report))
export const librarySchema = z.object({
  reports: z.array(reportSchema),
  saved: z.array(z.object({ businessId: z.string(), reportId: z.string(), video })),
})
