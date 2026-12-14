import { useEffect } from 'react'
import { Check } from 'lucide-react'
import { useCopy, useReports } from '../hooks/use-analyst'
export function Notification() {
  const { change } = useReports()
  const { t } = useCopy()
  const { isSuccess, reset, variables, submittedAt } = change
  useEffect(() => {
    if (!isSuccess) return
    const timer = setTimeout(reset, 2400)
    return () => clearTimeout(timer)
  }, [isSuccess, reset, submittedAt])
  if (!isSuccess || !variables) return null
  const key =
    variables.type === 'bookmark'
      ? variables.saved
        ? 'bookmarkDone'
        : 'bookmarkRemoved'
      : variables.type === 'save'
        ? 'saved'
        : variables.type + 'Done'
  return (
    <div
      role="status"
      className="fixed bottom-5 right-4 z-[60] flex max-w-[90vw] items-center gap-2 rounded-ds-md border bg-surface px-4 py-3 shadow-panel"
    >
      <Check size={16} className="text-success" />
      {t(key)}
    </div>
  )
}
