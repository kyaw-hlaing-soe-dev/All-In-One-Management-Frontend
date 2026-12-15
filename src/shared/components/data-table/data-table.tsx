import type { ReactNode } from 'react'
export interface Column<T> {
  label: string
  cell: (row: T) => ReactNode
}
export function DataTable<T extends { id: string }>({
  rows,
  columns,
  label,
}: {
  rows: T[]
  columns: Column<T>[]
  label: string
}) {
  return (
    <div className="@container rounded-ds-lg border bg-surface [overflow-wrap:anywhere]">
      <table aria-label={label} className="hidden w-full @3xl:table">
        <thead className="bg-surface-shell">
          <tr>
            {columns.map((c) => (
              <th key={c.label} scope="col">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-surface-shell last:[&>td]:border-b-0">
              {columns.map((c) => (
                <td key={c.label}>{c.cell(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul aria-label={label} className="divide-y @3xl:hidden">
        {rows.map((row) => (
          <li className="space-y-2 p-panel text-sm" key={row.id}>
            {columns.map((c, i) => (
              <div key={c.label} className="flex items-center justify-between gap-3">
                {i > 0 && <span className="text-caption text-muted-text">{c.label}</span>}
                <div className={i ? 'text-right' : 'font-semibold'}>{c.cell(row)}</div>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  )
}
