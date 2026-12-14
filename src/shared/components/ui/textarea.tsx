import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/utils'

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn('field-control block resize-y', className)} {...props} />
}
