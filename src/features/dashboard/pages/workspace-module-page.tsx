interface WorkspaceModulePageProps {
  title: string
}

export function WorkspaceModulePage({ title }: WorkspaceModulePageProps) {
  return (
    <section aria-label={title}>
      <h1 className="text-[20px] font-semibold text-[var(--color-text-body)]">{title}</h1>
      <div className="mt-4 min-h-40 rounded-ds-lg border border-dashed border-[var(--color-border-card)] bg-[var(--color-surface)] p-6" />
    </section>
  )
}
