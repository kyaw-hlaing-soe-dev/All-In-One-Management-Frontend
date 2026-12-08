import { useEffect } from 'react'
import { Link } from 'react-router'
import type { Language } from '@/shared/types/common.types'
import { BrandMark } from '../components/brand-mark'
import { StockDemo } from '../components/stock-demo'
import { landingCopy } from '../data/landing-copy'

interface LandingPageProps {
  lang: Language
  onToggleLanguage: () => void
}

export function LandingPage({ lang, onToggleLanguage }: LandingPageProps) {
  const text = landingCopy[lang]

  useEffect(() => {
    document.title = text.pageTitle
  }, [text.pageTitle])

  return (
    <div id="top" className="min-h-dvh bg-[var(--white)] text-[var(--ink)]">
      <header className="border-b border-[var(--line)]">
        <div className="mx-auto flex min-h-16 w-[min(1160px,90%)] items-center justify-between gap-8 md:min-h-[76px]">
          <BrandMark />
          <nav
            aria-label={text.navLabel}
            className="ml-auto hidden items-center gap-7 text-[0.88rem] font-semibold md:flex"
          >
            <a href="#demo" className="hover:text-[var(--blue-ink)]">
              {text.demo}
            </a>
            <a href="#features" className="hover:text-[var(--blue-ink)]">
              {text.features}
            </a>
            <a href="#questions" className="hover:text-[var(--blue-ink)]">
              {text.questions}
            </a>
          </nav>
          <button
            type="button"
            className="rounded-[8px] border border-[var(--line)] bg-[var(--white)] px-3 py-1.5 text-sm font-medium"
            lang={text.switchLangAttr}
            onClick={onToggleLanguage}
          >
            {text.switchLabel} <span aria-hidden="true">⇄</span>
          </button>
        </div>
      </header>

      <main>
        <div className="border-b border-[var(--line)] bg-[linear-gradient(115deg,var(--wash),var(--pale))]">
          <div className="mx-auto grid w-[min(1160px,90%)] grid-cols-1 items-center gap-8 py-9 md:grid-cols-[1.12fr_1fr] md:gap-[clamp(24px,5vw,72px)] md:py-[clamp(52px,7vw,104px)]">
            <section>
              <h1
                className={
                  lang === 'my'
                    ? 'text-[clamp(28px,6vw,40px)] leading-[1.65] font-bold tracking-normal md:text-[clamp(32px,3.6vw,52px)]'
                    : 'text-[clamp(44px,5.2vw,78px)] leading-[1.04] font-bold tracking-[-0.055em] text-balance'
                }
              >
                {text.headline}{' '}
                <em className="block font-bold not-italic text-[var(--blue-ink)]">{text.accent}</em>
              </h1>
              <p className="mt-[22px] mb-[30px] max-w-[48ch] text-[1.08rem] leading-[1.85] text-[var(--muted)]">
                {text.intro}
              </p>
              <div className="flex flex-wrap items-center gap-[22px] text-[0.92rem] font-semibold">
                <a
                  className="rounded-[8px] bg-[var(--blue-ink)] px-[18px] py-3 text-[var(--white)]"
                  href="#demo"
                  onClick={() => document.getElementById('demo')?.focus()}
                >
                  {text.start} <span aria-hidden="true">→</span>
                </a>
                <a href="#features" className="hover:text-[var(--blue-ink)]">
                  {text.more} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </section>

            <div className="rounded-[24px] border border-[var(--line)] bg-[var(--pale)] bg-[radial-gradient(var(--line)_1.5px,transparent_1.5px)] bg-[length:15px_15px] p-[clamp(16px,2.8vw,40px)]">
              <StockDemo text={text} />
            </div>
          </div>
        </div>

        <section className="mx-auto w-[min(1160px,90%)] py-9 md:py-[55px]" id="features">
          <h2 className="text-[clamp(26px,3vw,40px)] leading-[1.4] font-bold">{text.heading}</h2>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {text.cards.map(([label, title, body]) => (
              <article key={title} className="rounded-[12px] border border-[var(--line)] p-6">
                <small className="font-bold text-[var(--blue-ink)]">{label}</small>
                <h3 className="mt-3 mb-2 text-[1.2rem] leading-[1.5] font-semibold">{title}</h3>
                <p className="leading-[1.85] text-[var(--muted)]">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mx-auto grid w-[min(1160px,90%)] grid-cols-1 gap-[30px] border-t border-[var(--line)] py-9 md:grid-cols-[1fr_1.5fr] md:py-[55px]"
          id="questions"
        >
          <h2 className="text-[clamp(26px,3vw,40px)] leading-[1.4] font-bold">{text.faq}</h2>
          <div>
            {text.answers.map(([question, answer]) => (
              <details key={question} className="border-b border-[var(--line)] py-3.5">
                <summary className="cursor-pointer leading-[1.85] font-semibold">
                  {question}
                </summary>
                <p className="pt-2.5 leading-[1.85] text-[var(--muted)]">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-[min(1160px,90%)] flex-wrap items-center justify-between gap-5 border-t border-[var(--line)] py-7">
        <BrandMark />
        <Link
          to="/app/demo/dashboard"
          className="font-medium text-[var(--blue-ink)] hover:underline"
        >
          {text.previewCta} →
        </Link>
      </footer>
    </div>
  )
}
