import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router'
import Dashboard, { Unavailable } from './app/Dashboard'
import StockDemo from './StockDemo.jsx'
import { copy } from './landingCopy.js'
import './App.css'

function Brand() {
  return <a href="#top" className="brand" aria-label="All in One"><i aria-hidden="true"><b /><b /><b /></i>All in One</a>
}

function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('landing-language') === 'en' ? 'en' : 'my' }
    catch { return 'my' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('landing-language', lang) }
    catch { /* Language switching also works with storage disabled. */ }
  }, [lang])
  const toggleLanguage = () => setLang(lang === 'my' ? 'en' : 'my')
  return <Routes>
    <Route path="/" element={<Landing lang={lang} toggleLanguage={toggleLanguage} />} />
    <Route path="/app/:businessId/:module" element={<Dashboard lang={lang} toggleLanguage={toggleLanguage} />} />
    <Route path="*" element={<Unavailable lang={lang} />} />
  </Routes>
}

function Landing({ lang, toggleLanguage }) {
  useEffect(() => {
    document.title = lang === 'my' ? 'All in One · ဆိုင်နှင့် Telegram အရောင်းစီမံခန့်ခွဲမှု' : 'All in One · Shop and Telegram sales'
  }, [lang])
  const text = copy[lang]
  return (
    <div id="top">
      <header className="topbar"><div className="wrap top-inner"><Brand />
        <nav aria-label={lang === 'en' ? 'Navigation' : 'လမ်းညွှန်'}><a href="#demo">{text.demo}</a><a href="#features">{text.features}</a><a href="#questions">{text.questions}</a></nav>
        <button className="language" lang={lang === 'my' ? 'en' : 'my'} onClick={toggleLanguage}>{lang === 'my' ? 'English' : 'မြန်မာ'} <span aria-hidden="true">⇄</span></button>
      </div></header>
      <main>
        <div className="hero"><div className="wrap hero-inner">
          <section className="pitch"><h1>{text.headline} <em>{text.accent}</em></h1><p>{text.intro}</p>
            <div className="actions"><a className="primary" href="#demo" onClick={() => document.querySelector('.advance')?.focus()}>{text.start} <span aria-hidden="true">→</span></a><a href="#features">{text.more} <span aria-hidden="true">↓</span></a></div>
          </section>
          <div className="stage"><StockDemo text={text} /></div>
        </div></div>
        <section className="wrap features" id="features"><h2>{text.heading}</h2>
          <div className="cards">{text.cards.map(([label, title, body], i) => <article key={i}><small>{label}</small><h3>{title}</h3><p>{body}</p></article>)}</div>
        </section>
        <section className="wrap faq" id="questions"><h2>{text.faq}</h2><div>{text.answers.map(([q, a], i) => <details key={i}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      </main>
      <footer className="wrap landing-footer"><Brand /><Link to="/app/demo/dashboard">{lang === 'en' ? 'Preview dashboard' : 'နမူနာ ဒက်ရှ်ဘုတ်ကို ကြည့်ရန်'} →</Link></footer>
    </div>
  )
}

export default App
