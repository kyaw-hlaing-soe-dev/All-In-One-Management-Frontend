import { useState, type ComponentProps } from 'react'
import { PerformancePage as Page } from '../pages/performance-page'
import type { Report } from '../types/performance.types'

const report: Report = {
  totals: { views: 2100, likes: 120, comments: 0, shares: null },
  previous: { views: 2000, likes: 0, comments: null, shares: null },
  insight: {
    finding: {
      en: 'Review videos averaged more views.',
      my: 'Review Video တွေမှာ ပျမ်းမျှကြည့်ရှုမှု ပိုများပါတယ်။',
    },
    action: { en: 'Try another review.', my: 'နောက်ထပ် Review Video တစ်ခု စမ်းတင်ကြည့်ပါ။' },
    videoId: '6',
  },
  daily: [200, 300, 350, 500, 250, 400, 100].map((views, i) => ({
    date: '2026-12-0' + (i + 1),
    views,
    likes: [10, 20, 15, 30, 10, 25, 10][i],
    comments: 0,
    shares: null,
  })),
  videos: Array.from({ length: 6 }, (_, i) => ({
    id: String(i + 1),
    title: 'Cotton Shirt ' + (i + 1),
    format: i < 3 ? 'Product demo' : 'Review',
    views: (i + 1) * 100,
    likes: 30 - i * 4,
    comments: 0,
    shares: null,
    publishedAt: '2026-12-0' + (i + 1),
    url: 'https://example.com/invalid',
  })),
}
export function PerformancePage(props: ComponentProps<typeof Page>) {
  const [retried, setRetried] = useState(false)
  return (
    <Page
      {...props}
      data={{
        businessId: 'demo',
        account: '@shop',
        periods: {
          week: { status: 'ready', report },
          today: { status: 'empty' },
          days30: { status: 'loading' },
          month: retried
            ? { status: 'ready', report }
            : { status: 'error', retry: () => setRetried(true) },
        },
      }}
    />
  )
}
