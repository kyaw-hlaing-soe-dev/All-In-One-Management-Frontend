interface PlannerTextFieldProps {
  label: string
  value: string
  editable: boolean
  onChange: (value: string) => void
  id?: string
  ariaLabel?: string
  showLabel?: boolean
  displayStyle?: 'boxed' | 'plain'
  inputClassName?: string
}

export function PlannerTextField({
  label,
  value,
  editable,
  onChange,
  id,
  ariaLabel,
  showLabel = true,
  displayStyle = 'boxed',
  inputClassName = 'min-h-20',
}: PlannerTextFieldProps) {
  return (
    <div className="block space-y-1.5">
      {showLabel ? (
        id ? (
          <label htmlFor={id} className="block text-sm font-medium">
            {label}
          </label>
        ) : (
          <span className="block text-sm font-medium">{label}</span>
        )
      ) : null}
      {editable ? (
        <textarea
          id={id}
          className={`field-control resize-y ${inputClassName}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={ariaLabel ?? (showLabel ? undefined : label)}
        />
      ) : (
        <p
          className={
            displayStyle === 'boxed'
              ? 'rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface-shell)] p-3 text-sm leading-relaxed'
              : 'whitespace-pre-wrap text-sm leading-relaxed'
          }
        >
          {value}
        </p>
      )}
    </div>
  )
}
