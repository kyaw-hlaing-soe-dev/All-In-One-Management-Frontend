import { useState } from 'react'

const quantities = [8, 7, 7, 5]
const changes = ['+8', '−1', '0', '−2']

export default function StockDemo({ text }) {
  const [step, setStep] = useState(0)
  return (
    <section className="ledger" id="demo" aria-labelledby="ledger-title" tabIndex="-1">
      <header className="ledger-head"><span className="shop-dot" />{text.sample}<span className="ledger-id">SKU / 001</span></header>
      <div className="paper">
        <div className="ledger-title"><h2 id="ledger-title">{text.ledger}</h2><span className="barcode" aria-hidden="true" /></div>
        <div className="product"><strong>{text.item}</strong><span>{text.variant} · 18,000 MMK</span></div>
        <div className="quantity" aria-live="polite" aria-atomic="true"><span>{text.available}</span><div><b>{quantities[step]}</b> {text.units}</div></div>
        <h3>{text.history}</h3>
        <ol className="movements">{text.events.slice(0, step + 1).map((event, i) => <li key={i}><span>{event}</span><b>{changes[i]}</b></li>)}</ol>
        <button className="advance" onClick={() => setStep((step + 1) % quantities.length)}>{text.actions[step]} <span aria-hidden="true">{step === 3 ? '↺' : '→'}</span></button>
      </div>
    </section>
  )
}
