import { Button } from '../ui/button'
export function TablePagination({
  page,
  pages,
  onPage,
  previous,
  next,
}: {
  page: number
  pages: number
  onPage: (page: number) => void
  previous: string
  next: string
}) {
  if (pages <= 1) return null
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
      <Button variant="outline" size="sm" disabled={page === 1} onClick={() => onPage(page - 1)}>
        {previous}
      </Button>
      {page} / {pages}
      <Button
        variant="outline"
        size="sm"
        disabled={page === pages}
        onClick={() => onPage(page + 1)}
      >
        {next}
      </Button>
    </div>
  )
}
