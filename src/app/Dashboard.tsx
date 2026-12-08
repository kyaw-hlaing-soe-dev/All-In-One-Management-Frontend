import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useParams } from 'react-router'
import { Menu, PanelLeftClose, PanelLeftOpen, Store, UserRound, X } from 'lucide-react'
import { destinations, type Language } from './navigation'
import './dashboard.css'

const labels = {
  en: { shop: 'Demo shop', account: 'Demo account', home: 'Back to home', nav: 'Workspace navigation', close: 'Close navigation', missing: 'Page unavailable' },
  my: { shop: 'နမူနာဆိုင်', account: 'နမူနာအကောင့်', home: 'ပင်မစာမျက်နှာသို့', nav: 'လုပ်ငန်းမီနူး', close: 'မီနူး ပိတ်ရန်', missing: 'ဤစာမျက်နှာကို ဖွင့်၍မရပါ' },
}

export function Unavailable({ lang }: { lang: Language }) {
  const text = labels[lang]
  useEffect(() => { document.title = text.missing + ' · All in One' }, [text])
  return <main className="unavailable"><h1>{text.missing}</h1><Link to="/">{text.home}</Link></main>
}

function Navigation({ lang, onSelect }: { lang: Language, onSelect?: () => void }) {
  return <nav className="workspace-nav" aria-label={labels[lang].nav}>
    {destinations.map(({ path, icon: Icon, ...names }) =>
      <NavLink key={path} end to={'/app/demo/' + path} onClick={onSelect} title={names[lang]}>
        <Icon size={19} aria-hidden="true" /><span>{names[lang]}</span>
      </NavLink>)}
  </nav>
}

interface Props {
  lang: Language
  toggleLanguage: () => void
}

export default function Dashboard({ lang, toggleLanguage }: Props) {
  const { businessId, module } = useParams()
  const page = destinations.find(item => item.path === module)
  const text = labels[lang]
  const [collapsed, setCollapsed] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()
  useEffect(() => {
    drawer.current?.close()
    if (businessId === 'demo' && page) document.title = page[lang] + ' · All in One'
  }, [key, lang, page, businessId])
  useEffect(() => {
    const breakpoint = matchMedia('(min-width: 768px)')
    const onResize = () => { if (breakpoint.matches) drawer.current?.close() }
    breakpoint.addEventListener('change', onResize)
    return () => breakpoint.removeEventListener('change', onResize)
  }, [])
  if (!page || businessId !== 'demo') return <Unavailable lang={lang} />
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  return <div className={'workspace' + (collapsed ? ' compact' : '')}>
    <header className="workspace-header">
      <button className="desktop-toggle" aria-label={text.nav} aria-expanded={!collapsed} aria-controls="desktop-nav" onClick={() => setCollapsed(!collapsed)}><CollapseIcon /></button>
      <button ref={opener} className="mobile-toggle" aria-label={text.nav} aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}><Menu /></button>
      <div className="shop-name"><Store size={18} aria-hidden="true" />{text.shop}<small>MMK</small></div>
      <button className="locale" onClick={toggleLanguage} lang={lang === 'en' ? 'my' : 'en'}>{lang === 'en' ? 'မြန်မာ' : 'English'}</button>
      <button aria-label={text.account} popoverTarget="demo-account"><UserRound /></button>
      <div id="demo-account" popover="auto" className="account-panel"><strong>{text.account}</strong><Link to="/">{text.home}</Link></div>
    </header>
    <aside id="desktop-nav"><Navigation lang={lang} /></aside>
    <dialog ref={drawer} className="workspace-drawer" aria-label={text.nav} onClose={() => opener.current?.focus()} onClick={e => {
      if (e.target === drawer.current) {
        const box = drawer.current.getBoundingClientRect()
        if (e.clientX >= box.right || e.clientX < box.left) drawer.current.close()
      }
    }}>
      <button className="drawer-close" aria-label={text.close} onClick={() => drawer.current?.close()}><X /></button>
      <Navigation lang={lang} onSelect={() => drawer.current?.close()} />
    </dialog>
    <main className="workspace-main"><h1>{page[lang]}</h1><div className="workspace-content" /></main>
  </div>
}
