import type { CSSProperties } from 'react'
import { Button } from 'primereact/button'
import { Chip } from 'primereact/chip'
import { Tag } from 'primereact/tag'
import { projects, studio, year } from './content'
import corunnaMark from './assets/corunna-mark.svg'
import { Credentials } from './Credentials'
import { ProjectLinks } from './ProjectLinks'
import './harbour.css'

/** The site: light and editorial, with lots of white space and each product in its own colours. */
export function Harbour() {
  return (
    <div className="hb">
      <header className="hb-bar">
        <a className="hb-logo" href="#top">
          <img className="hb-logo-mark" src={corunnaMark} alt="" />
          <span className="hb-logo-text">
            <strong>Corunna</strong>
            <small>Developers</small>
          </span>
        </a>
        <nav className="hb-nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#studio">Studio</a>
          <Button label="Get in touch" size="small" className="hb-cta" onClick={() => (location.href = `mailto:${studio.email}`)} />
        </nav>
      </header>

      <section className="hb-hero" id="top">
        <div className="hb-hero-text">
          <p className="hb-eyebrow">{studio.tagline}</p>
          <h1>
            Software people <em>actually</em> use.
          </h1>
          <p className="hb-lead">{studio.intro}</p>
          <div className="hb-hero-actions">
            <Button label="See our work" icon="pi pi-arrow-down" iconPos="right" onClick={() => document.getElementById('work')?.scrollIntoView()} />
            <Button label="Contact us" outlined onClick={() => (location.href = `mailto:${studio.email}`)} />
          </div>
        </div>
        <div className="hb-hero-stack" aria-hidden>
          {projects.map((p, i) => (
            <div key={p.id} className="hb-hero-tile" style={{ '--c': p.colour, '--i': i } as CSSProperties}>
              <img src={p.logo} alt="" />
              <div>
                <strong>{p.name}</strong>
                <span>{p.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Credentials />

      <section className="hb-work" id="work">
        <div className="hb-section-head">
          <p className="hb-eyebrow">Our work</p>
          <h2>Three products, built and run in-house</h2>
        </div>
        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`hb-project${i % 2 ? ' hb-project-flip' : ''}`}
            style={{ '--c': p.colour, '--a': p.accent, '--ink': p.ink } as CSSProperties}
          >
            <div className="hb-project-text">
              <Tag value={p.category} className="hb-tag" />
              <h3>{p.name}</h3>
              <p className="hb-project-summary">{p.summary}</p>
              <p>{p.description}</p>
              <ul className="hb-highlights">
                {p.highlights.map((h) => (
                  <li key={h}>
                    <i className="pi pi-check" aria-hidden /> {h}
                  </li>
                ))}
              </ul>
              <div className="hb-chips">
                {p.stack.map((s) => (
                  <Chip key={s} label={s} />
                ))}
              </div>
              <ProjectLinks project={p} />
              <a className="hb-visit p-button" href={p.url} target="_blank" rel="noopener">
                Visit {p.host} <i className="pi pi-arrow-up-right" aria-hidden />
              </a>
            </div>
            <div className="hb-project-visual">
              <div className="hb-window">
                <div className="hb-window-bar">
                  <span />
                  <span />
                  <span />
                  <em>{p.host}</em>
                </div>
                <div className="hb-window-body">
                  <img src={p.logo} alt={`${p.name} logo`} />
                  <strong>{p.name}</strong>
                  <span>{p.summary}</span>
                  <div className="hb-platforms">
                    {p.platforms.map((pl) => (
                      <span key={pl}>{pl}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="hb-studio" id="studio">
        <div className="hb-section-head">
          <p className="hb-eyebrow">The studio</p>
          <h2>Small team, whole product</h2>
        </div>
        <div className="hb-principles">
          {studio.principles.map((pr) => (
            <div key={pr.title} className="hb-principle">
              <i className={pr.icon} aria-hidden />
              <h3>{pr.title}</h3>
              <p>{pr.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hb-contact">
        <h2>Have an idea, or a question about one of our products?</h2>
        <a className="p-button p-button-lg hb-contact-btn" href={`mailto:${studio.email}`}>
          <i className="pi pi-envelope" aria-hidden /> {studio.email}
        </a>
      </section>

      <footer className="hb-footer">
        <span>
          © {year} {studio.legalName}
        </span>
        <span>Made in Australia</span>
      </footer>
    </div>
  )
}
