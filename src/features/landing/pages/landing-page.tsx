import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  BarChart3,
  CreditCard,
  Menu,
  Package,
  Receipt,
  Send,
  ShoppingBag,
  Store,
  Truck,
  X,
} from 'lucide-react'
import type { Language } from '@/shared/types/common.types'
import { BrandMark } from '../components/brand-mark'
import { StockDemo } from '../components/stock-demo'
import { TelegramMascot } from '../components/telegram-mascot'
import { ShopPlans } from '../components/shop-plans'
import '../landing.css'
import { landingCopy } from '../data/landing-copy'

interface LandingPageProps {
  lang: Language
  onToggleLanguage: () => void
}

export function LandingPage({ lang, onToggleLanguage }: LandingPageProps) {
  const text = landingCopy[lang]
  const [feature, setFeature] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [label, , body] = text.cards[feature]
  const signIn = lang === 'en' ? 'Sign in' : 'အကောင့်ဝင်ရန်'
  const photos = [
    null,
    {
      src: new URL('../../../assets/telegram-shopassist.jpg', import.meta.url).href,
      alt: text.telegramPhotoAlt,
      crop: '89 105 542 1130',
      width: 720,
      height: 1280,
    },
    {
      src: new URL('../../../assets/myanmar-payments.jpg', import.meta.url).href,
      alt: text.paymentsPhotoAlt,
      crop: '32 198 300 500',
      width: 1280,
      height: 720,
    },
  ]
  const photo = photos[feature]

  useEffect(() => {
    document.title = text.pageTitle
  }, [text.pageTitle])

  return (
    <div id="top" className="min-h-screen bg-surface-subtle text-text-body" lang={lang}>
      <a className="demo-strip" href="#demo">
        <span>{text.demo}</span>
        {text.start} <ArrowRight size={16} aria-hidden="true" />
      </a>
      <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur">
        <div className="relative mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandMark />
          <button
            className="inline-grid size-10 place-items-center rounded-ds-md text-text-body hover:bg-surface-shell lg:hidden"
            type="button"
            aria-label={text.navLabel}
            aria-expanded={menuOpen}
            aria-controls="shop-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <nav
            id="shop-navigation"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-border-card bg-surface p-4 shadow-sm lg:static lg:flex lg:flex-row lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
            aria-label={text.navLabel}
            onClick={() => setMenuOpen(false)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setMenuOpen(false)
            }}
          >
            <a
              className="rounded-ds-md px-3 py-2 text-sm text-muted-text hover:bg-surface-shell hover:text-text-body"
              href="#features"
            >
              {text.features}
            </a>
            <a
              className="rounded-ds-md px-3 py-2 text-sm text-muted-text hover:bg-surface-shell hover:text-text-body"
              href="#demo"
            >
              {text.demo}
            </a>
            <a
              className="rounded-ds-md px-3 py-2 text-sm text-muted-text hover:bg-surface-shell hover:text-text-body"
              href="#plans"
            >
              {text.plansLabel}
            </a>
            <a
              className="rounded-ds-md px-3 py-2 text-sm text-muted-text hover:bg-surface-shell hover:text-text-body"
              href="#questions"
            >
              {text.questions}
            </a>
            <button
              className="rounded-ds-md px-3 py-2 text-left text-sm text-muted-text hover:bg-surface-shell hover:text-text-body"
              type="button"
              onClick={onToggleLanguage}
              lang={text.switchLangAttr}
            >
              {text.switchLabel}
            </button>
            <Link
              className="inline-flex min-h-10 items-center justify-center rounded-ds-md bg-brand px-4 py-2 text-sm font-medium text-on-brand transition-colors hover:bg-brand-hover"
              to="/login"
            >
              {signIn}
            </Link>
          </nav>
        </div>
      </header>
      <main>
        <section className="shop-hero">
          <div className="shop-intro">
            <p lang="en">Ordexa</p>
            <h1>
              {text.headline} <span>{text.accent}</span>
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a className="shop-action" href="#demo">
                {text.start}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="font-semibold hover:text-brand" href="#features">
                {text.more}
              </a>
            </div>
          </div>
          <div className="shop-orbit" aria-hidden="true">
            <svg
              viewBox="0 0 400 400"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="1 11"
            >
              <ellipse
                cx="200"
                cy="200"
                rx="181"
                ry="85"
                transform="rotate(-33 200 200)"
                stroke="#6049ea"
              />
              <ellipse
                cx="200"
                cy="200"
                rx="181"
                ry="85"
                transform="rotate(42 200 200)"
                stroke="#ff5359"
              />
              <ellipse
                cx="200"
                cy="200"
                rx="175"
                ry="104"
                transform="rotate(100 200 200)"
                stroke="#11b78a"
              />
            </svg>
            <TelegramMascot />
            {[Store, Send, CreditCard, ShoppingBag, Truck, Package, Receipt, BarChart3].map(
              (Icon, index) => (
                <div key={index}>
                  <Icon />
                </div>
              ),
            )}
          </div>
        </section>
        <StockDemo text={text} />
        <div className="landing-story">
          <div className="landing-story-stage mx-auto grid max-w-5xl gap-5 px-4 py-20 text-center sm:px-6 sm:py-24">
            {text.story.map((line, index) => {
              const words = line.split(/\s+/)
              return (
                <p
                  key={line}
                  className="text-2xl font-bold leading-relaxed text-text-body sm:text-3xl"
                >
                  {words.map((word, i) => {
                    const style = {
                      '--word-start': index * 33 + (i / words.length) * 16 + '%',
                      '--line-end': (index + 1) * 33 + '%',
                    } as CSSProperties
                    return (
                      <span key={i} style={style}>
                        {word}{' '}
                      </span>
                    )
                  })}
                </p>
              )
            })}
          </div>
        </div>
        <section
          id="features"
          className="scroll-mt-20 px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8"
        >
          <h2 className="text-2xl font-semibold text-text-body sm:text-3xl">{text.features}</h2>
          <div className="mx-auto my-10 grid h-[360px] max-w-4xl place-items-center rounded-ds-xl border border-border-card bg-surface-shell p-6 shadow-sm">
            <div className="relative aspect-[9/16] h-full max-h-[320px] overflow-hidden rounded-[26px] border-4 border-border-control bg-surface shadow-lg">
              {photo ? (
                <a
                  href={photo.src}
                  className="absolute inset-1 grid place-items-center overflow-hidden rounded-[20px] bg-surface"
                  aria-label={photo.alt}
                >
                  <svg viewBox={photo.crop} aria-hidden="true" className="block w-full">
                    <image href={photo.src} width={photo.width} height={photo.height} />
                  </svg>
                </a>
              ) : (
                <div className="absolute inset-1 grid content-center gap-3 rounded-[20px] bg-surface-shell p-7 text-center">
                  <small className="text-muted-text">{label}</small>
                  <strong className="text-text-body">{text.variant}</strong>
                  <span className="text-xs text-muted-text">SKU / 001</span>
                </div>
              )}
            </div>
          </div>
          <div
            className="flex flex-wrap justify-center gap-2"
            role="group"
            aria-label={text.features}
          >
            {text.cards.map(([name], i) => (
              <button
                className="rounded-ds-md border border-border-card px-4 py-2 text-sm text-muted-text transition-colors hover:bg-surface-shell aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:text-brand"
                key={name}
                aria-pressed={feature === i}
                onClick={() => setFeature(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="mx-auto mt-5 min-h-12 max-w-xl text-muted-text" aria-live="polite">
            {body}
          </p>
        </section>
        <section className="bg-surface-shell px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-text-body sm:text-3xl">
            {text.heading}
          </h2>
          <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-3">
            {text.cards.map(([name, heading, description]) => (
              <article className="shop-benefit" key={name}>
                <h3 className="text-lg font-semibold text-text-body">{heading}</h3>
                <p className="mt-3 leading-6 text-muted-text">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <ShopPlans text={text} />
        <section
          id="questions"
          className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20"
        >
          <h2 className="mb-8 text-center text-2xl font-semibold text-text-body sm:text-3xl">
            {text.faq}
          </h2>
          {text.answers.map(([q, a], i) => (
            <details key={q} className="border-t border-border-card">
              <summary className="flex cursor-pointer items-center gap-4 py-5 font-medium text-text-body">
                <span className="text-sm tabular-nums text-brand" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {q}
              </summary>
              <p className="max-w-2xl pb-5 pl-9 leading-7 text-muted-text">{a}</p>
            </details>
          ))}
          <div className="border-t border-border-card" />
        </section>
        <section className="bg-brand-soft px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-semibold text-text-body">{text.ledger}</h2>
          <Link
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-ds-md bg-brand px-5 py-2.5 font-medium text-on-brand transition-colors hover:bg-brand-hover"
            to="/businesses/demo/dashboard"
          >
            {text.previewCta}
          </Link>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border-card bg-surface px-4 py-6 sm:px-6 lg:px-8">
        <BrandMark />
        <Link className="text-sm font-medium text-brand hover:text-brand-hover" to="/login">
          {signIn}
        </Link>
      </footer>
    </div>
  )
}
