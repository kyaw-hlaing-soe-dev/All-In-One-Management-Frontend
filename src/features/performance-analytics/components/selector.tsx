import { useTranslation } from 'react-i18next'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'

interface Props<T extends string> {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
}
export function Selector<T extends string>({ label, value, options, onChange }: Props<T>) {
  const { t } = useTranslation('performance')
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={label}
        className="w-auto gap-3 border-border-card py-1.5 font-medium"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" sideOffset={4}>
        {options.map((key) => (
          <SelectItem className="min-h-control" key={key} value={key}>
            {t(String(key))}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
