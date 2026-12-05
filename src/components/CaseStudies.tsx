import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/case-studies'
import '../styles/case-studies.css'

export function CaseStudies() {
  return <section id="case-studies" className="case-studies-section panel" aria-labelledby="case-studies-heading">
    <header className="display-heading left-heading">
      <span className="section-watermark" aria-hidden="true">CASE STUDIES</span>
      <h2 id="case-studies-heading">/PROJECT NOTES</h2>
    </header>
    <div className="case-studies-body">
      <p className="case-studies-intro">A closer look at four projects — the problem, the build and the evidence you can inspect.</p>
      <div className="case-studies-grid">
        {caseStudies.map((study, index) => <article className="case-study" key={study.id}>
          <header>
            <p className="case-study-index"><span>{String(index + 1).padStart(2, '0')}</span>{study.category}</p>
            <h3>{study.title}</h3>
            <p className="case-study-summary">{study.summary}</p>
          </header>
          <dl>
            <div><dt>Problem</dt><dd>{study.problem}</dd></div>
            <div><dt>Approach</dt><dd>{study.approach}</dd></div>
          </dl>
          <ul className="case-study-stack" aria-label={`${study.title} technologies`}>
            {study.tech.map(tech => <li key={tech}>{tech}</li>)}
          </ul>
          <div className="case-study-links">
            <a href={study.link} target="_blank" rel="noreferrer">{study.linkLabel}<ArrowUpRight size={13} aria-hidden="true"/></a>
            {study.source && <a href={study.source} target="_blank" rel="noreferrer">Prototype source<ArrowUpRight size={13} aria-hidden="true"/></a>}
          </div>
        </article>)}
      </div>
    </div>
  </section>
}
