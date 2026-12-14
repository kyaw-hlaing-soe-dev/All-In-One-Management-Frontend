import { z } from 'zod'
import { categories } from '@/shared/constants/product-categories'

export const contacts = ['phone', 'email', 'city', 'address'] as const
export const platforms = ['facebook', 'tiktok', 'telegram'] as const
const socialPatterns = {
  facebook: /^https:\/\/(?:(?:www|m)\.)?facebook\.com\/(?:[\w.-]+|profile\.php\?id=\d+)\/?$/i,
  tiktok: /^https:\/\/(?:www\.)?tiktok\.com\/@[\w.]+\/?$/i,
  telegram: /^(?:https:\/\/t\.me\/|@?)[a-z][\w]{4,31}\/?$/i,
}
export function socialUrl(value: string) {
  return /^https:/i.test(value) ? value : 'https://t.me/' + value.replace(/^@/, '')
}
const social = (key: keyof typeof socialPatterns) =>
  z
    .string()
    .trim()
    .refine((value) => !value || socialPatterns[key].test(value), 'invalidLink')
export const logoTypes = ['image/jpeg', 'image/png', 'image/webp']
export const maxLogoSize = 2 * 1024 * 1024
const phone = z
  .string()
  .trim()
  .refine((value) => {
    if (!value) return true
    const digits = value
      .replace(/[၀-၉]/g, (c) => String(c.charCodeAt(0) - 0x1040))
      .replace(/[ ()-]/g, '')
    return /^(?:0|\+?95)[1-9]\d{6,10}$/.test(digits)
  }, 'invalidPhone')

export const profileSchema = z.object({
  name: z.string().trim().min(1, 'nameRequired'),
  category: z.enum(categories, { error: 'categoryRequired' }),
  products: z.array(
    z.object({
      name: z
        .string()
        .trim()
        .max(180, 'invalidProduct')
        .refine((value) => !value || /[^,၊\s]/.test(value), 'invalidProduct'),
    }),
  ),
  logo: z
    .string()
    .max(2800000)
    .regex(/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/)
    .or(z.literal('')),
  description: z.string().trim(),
  phone,
  email: z
    .string()
    .trim()
    .pipe(z.email('invalidEmail').or(z.literal(''))),
  city: z.string().trim(),
  address: z.string().trim(),
  facebook: social('facebook'),
  tiktok: social('tiktok'),
  telegram: social('telegram'),
})
export type Profile = z.infer<typeof profileSchema>
