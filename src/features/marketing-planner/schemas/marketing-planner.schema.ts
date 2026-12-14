import { z } from 'zod'

export const marketingPlanRequestSchema = z.object({
  goal: z.enum([
    'increase-sales',
    'promote-new-product',
    'clear-old-stock',
    'increase-brand-awareness',
  ]),
  productId: z.string().min(1, 'productRequired'),
  platform: z.enum(['tiktok', 'facebook', 'both']),
  durationDays: z.coerce.number().pipe(z.union([z.literal(7), z.literal(14), z.literal(30)])),
})

export const marketingContentEditSchema = z.object({
  idea: z.string().trim().min(1, 'fieldRequired'),
  contentType: z.string().trim().min(1, 'fieldRequired'),
  caption: z.string().trim().min(1, 'fieldRequired'),
  hashtags: z.string(),
  scheduledAt: z.string().min(1, 'fieldRequired'),
})

const localizedCopySchema = z.object({ en: z.string(), my: z.string() })

export const marketingContentSchema = z.object({
  id: z.string(),
  platform: z.enum(['tiktok', 'facebook']),
  idea: localizedCopySchema,
  contentType: localizedCopySchema,
  whyThisPost: localizedCopySchema.default({ en: '', my: '' }),
  creationSteps: z.array(localizedCopySchema).default([]),
  suggestedStructure: z.array(localizedCopySchema).default([]),
  practicalTips: z.array(localizedCopySchema).default([]),
  caption: localizedCopySchema,
  hashtags: z.array(z.string()),
  callToAction: localizedCopySchema.default({ en: '', my: '' }),
  scheduledAt: z.string(),
  status: z.enum(['proposed', 'scheduled', 'posted']),
})

export const marketingPlanSchema = z.object({
  id: z.string(),
  businessId: z.string(),
  generation: z.number().int().nonnegative().default(0),
  name: localizedCopySchema,
  status: z.enum(['draft', 'scheduled']),
  goal: z.enum([
    'increase-sales',
    'promote-new-product',
    'clear-old-stock',
    'increase-brand-awareness',
  ]),
  productId: z.string(),
  productName: localizedCopySchema,
  platform: z.enum(['tiktok', 'facebook', 'both']),
  durationDays: z.union([z.literal(7), z.literal(14), z.literal(30)]),
  strategy: localizedCopySchema,
  targetAudience: localizedCopySchema,
  recommendedContentTypes: z.array(localizedCopySchema),
  content: z.array(marketingContentSchema),
  createdAt: z.string(),
})

export const marketingPlansSchema = z.array(marketingPlanSchema)

export type MarketingPlanFormValues = z.input<typeof marketingPlanRequestSchema>
