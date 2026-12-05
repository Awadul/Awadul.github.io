import { faqs } from '../data/faq'
import '../styles/faq.css'

export function Faq() {
  return <section id="faq" className="faq-section panel" aria-labelledby="faq-heading">
    <header className="display-heading left-heading">
      <span className="section-watermark" aria-hidden="true">FAQ</span>
      <h2 id="faq-heading">/QUESTIONS</h2>
    </header>
    <p className="faq-intro">Practical answers before we start.</p>
    <div className="faq-list">
      {faqs.map((item, index) => <details className="faq-item" key={item.question} open={index === 0}>
        <summary><span>{item.question}</span></summary>
        <div className="faq-answer"><p>{item.answer}</p></div>
      </details>)}
    </div>
  </section>
}
