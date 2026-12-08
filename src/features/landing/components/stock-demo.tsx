import { useState } from 'react'
import type { LandingCopy } from '../data/landing-copy'

const QUANTITIES = [8, 7, 7, 5] as const
const CHANGES = ['+8', '−1', '0', '−2'] as const

interface StockDemoProps {
  text: LandingCopy
}

export function StockDemo({ text }: StockDemoProps) {
  const [step, setStep] = useState(0)

  return (
    <section
      className="scroll-mt-5 overflow-hidden rounded-[14px] border border-[var(--line)] bg-[var(--white)] shadow-[0_15px_38px_#142b461a]"
      id="demo"
      aria-labelledby="ledger-title"
      tabIndex={-1}
    >
      <header className="flex items-center gap-2 bg-[var(--ink)] px-5 py-3 text-[0.8rem] text-[var(--white)]">
        <span className="h-2 w-2 rounded-full bg-[var(--mint)]" aria-hidden="true" />
        <span>{text.sample}</span>
        <span className="ml-auto font-mono text-[11px] tracking-[0.08em]">SKU / 001</span>
      </header>

      <div className="p-[clamp(16px,2vw,28px)]">
        <div className="flex items-center justify-between gap-3">
          <h2 id="ledger-title" className="text-[1.25rem] font-semibold">
            {text.ledger}
          </h2>
          <span
            aria-hidden="true"
            className="h-[22px] w-12 shrink-0 bg-[repeating-linear-gradient(90deg,var(--ink)_0_2px,transparent_2px_4px,var(--ink)_4px_5px,transparent_5px_8px)]"
          />
        </div>

        <div className="my-4 border-t border-dashed border-[var(--line)] pt-4">
          <strong className="block">{text.item}</strong>
          <span className="block text-[0.85rem] text-[var(--muted)]">
            {text.variant} · 18,000 MMK
          </span>
        </div>

        <div
          className="flex items-center justify-between rounded-[8px] bg-[var(--mint)] px-3.5 py-2.5 font-semibold text-[var(--green)]"
          aria-live="polite"
          aria-atomic="true"
        >
          <span>{text.available}</span>
          <div>
            <b className="align-middle text-[36px] leading-none font-bold tabular-nums">
              {QUANTITIES[step]}
            </b>{' '}
            {text.units}
          </div>
        </div>

        <h3 className="mt-3.5 text-[0.85rem] font-semibold">{text.history}</h3>
        <ol className="my-1.5 mb-3.5 list-none space-y-1 p-0 text-[0.85rem] text-[var(--muted)]">
          {text.events.slice(0, step + 1).map((event, index) => (
            <li key={event} className="flex items-center justify-between gap-3">
              <span>{event}</span>
              <b className="tabular-nums">{CHANGES[index]}</b>
            </li>
          ))}
        </ol>

        <button
          type="button"
          className="flex w-full items-center justify-between gap-3 rounded-[8px] border border-[var(--line)] bg-[var(--pale)] px-3.5 py-[11px] text-left font-semibold text-[var(--blue-ink)] transition-colors hover:border-[var(--brand)]"
          onClick={() => setStep((current) => (current + 1) % QUANTITIES.length)}
        >
          <span>{text.actions[step]}</span>
          <span aria-hidden="true">{step === 3 ? '↺' : '→'}</span>
        </button>
      </div>
    </section>
  )
}
