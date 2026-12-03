import { useEffect, useRef, type CSSProperties } from 'react'
import { Button } from 'primereact/button'
import { projects, studio, year } from './content'
import corunnaMark from './assets/corunna-mark.svg'
import { Catchment } from './Catchment'
import { ProductStory } from './ProductStory'
import { ProjectText, WindowBody } from './ProjectText'
import { startScrollEffects } from './scrollfx'
import './harbour.css'
import './scrollfx.css'

const headline = ['Software', 'people', 'actually', 'use.']
const contactLine = 'Have an idea, or a question about one of our products?'

/** The site: light and editorial, with lots of white space and each product in its own colours. */
export function Harbour() {
  const page = useRef<HTMLDivElement>(null)
  useEffect(() => (page.current ? startScrollEffects(page.current) : undefined), [])

  return (
    <div className="hb" ref={page}>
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
        <i className="hb-waterline" data-fx="waterline" aria-hidden />
      </header>

      <section className="hb-hero" id="top" data-fx="hero">
        <div className="hb-hero-text">
          <p className="hb-eyebrow">{studio.tagline}</p>
          <h1 aria-label={headline.join(' ')}>
            {headline.map((w, i) => (
              <span key={w} className="hb-word" style={{ '--n': i } as CSSProperties} aria-hidden>
                {w === 'actually' ? <em>{w}</em> : w}{' '}
              </span>
            ))}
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

      <Catchment />

      <section className="hb-work" id="work">
        <div className="hb-section-head">
          <p className="hb-eyebrow">Our work</p>
          <h2>Three products, built and run in-house</h2>
        </div>
        <ProductStory />
        {projects.map((p, i) => (
          <article
            key={p.id}
            className={`hb-project${i % 2 ? ' hb-project-flip' : ''}`}
            data-fx="tilt"
            style={{ '--c': p.colour, '--a': p.accent, '--ink': p.ink } as CSSProperties}
          >
            <div className="hb-project-text">
              <ProjectText project={p} />
            </div>
            <div className="hb-project-visual">
              <div className="hb-window">
                <div className="hb-window-bar">
                  <span />
                  <span />
                  <span />
                  <em>{p.host}</em>
                </div>
                <WindowBody project={p} />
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
        <div className="hb-principles" data-fx="stack">
          {studio.principles.map((pr, i) => (
            <div key={pr.title} className="hb-principle" style={{ '--n': i } as CSSProperties}>
              <i className={pr.icon} aria-hidden />
              <h3>{pr.title}</h3>
              <p>{pr.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hb-contact" data-fx="contact">
        <h2 aria-label={contactLine}>
          {contactLine.split(' ').map((w, i) => (
            <span key={i} data-word aria-hidden>
              {w}{' '}
            </span>
          ))}
        </h2>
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
