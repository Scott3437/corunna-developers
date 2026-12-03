import { useState, type CSSProperties } from 'react'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { Tag } from 'primereact/tag'
import { projects, studio, year, type Project } from '../content'
import './midnight.css'

/** Option B: dark and techy. A bento grid of glowing project tiles; each opens its details. */
export function Midnight() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <div className="mn">
      <div className="mn-glow" aria-hidden />
      <header className="mn-bar">
        <a className="mn-logo" href="#top">
          corunna<span>/developers</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#studio">Studio</a>
          <a href={`mailto:${studio.email}`}>Contact</a>
        </nav>
      </header>

      <section className="mn-hero" id="top">
        <Tag value="Independent studio · Australia" rounded className="mn-pill" />
        <h1>
          We build products
          <br />
          <span>for the community.</span>
        </h1>
        <p>{studio.intro}</p>
        <div className="mn-actions">
          <Button label="Explore our work" icon="pi pi-arrow-down" iconPos="right" onClick={() => document.getElementById('work')?.scrollIntoView()} />
          <Button label="Say hello" text icon="pi pi-envelope" onClick={() => (location.href = `mailto:${studio.email}`)} />
        </div>
        <dl className="mn-stats">
          <div>
            <dt>3</dt>
            <dd>products, built and run in-house</dd>
          </div>
          <div>
            <dt>3</dt>
            <dd>platforms: web, iPhone, Android</dd>
          </div>
          <div>
            <dt>100%</dt>
            <dd>designed and built in Australia</dd>
          </div>
        </dl>
      </section>

      <section className="mn-bento" id="work" aria-label="Our work">
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            className={`mn-tile mn-tile-${i}`}
            style={{ '--c': p.colour, '--a': p.accent } as CSSProperties}
            onClick={() => setOpen(p)}
          >
            <span className="mn-tile-top">
              <img src={p.logo} alt="" />
              <span className="mn-tile-cat">{p.category}</span>
            </span>
            <span className="mn-tile-name">{p.name}</span>
            <span className="mn-tile-summary">{p.summary}</span>
            <span className="mn-tile-stack">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </span>
            <span className="mn-tile-more">
              Details <i className="pi pi-arrow-right" aria-hidden />
            </span>
          </button>
        ))}
        <div className="mn-tile mn-tile-note">
          <i className="pi pi-sparkles" aria-hidden />
          <span className="mn-tile-name">What's next?</span>
          <span className="mn-tile-summary">We are always building. Got a problem worth solving? Tell us about it.</span>
          <a href={`mailto:${studio.email}`}>
            {studio.email} <i className="pi pi-arrow-up-right" aria-hidden />
          </a>
        </div>
      </section>

      <section className="mn-studio" id="studio">
        <h2>How we work</h2>
        <div className="mn-principles">
          {studio.principles.map((pr, i) => (
            <div key={pr.title}>
              <span className="mn-num">0{i + 1}</span>
              <h3>{pr.title}</h3>
              <p>{pr.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mn-footer">
        <span>
          © {year} {studio.legalName}
        </span>
        <a href={`mailto:${studio.email}`}>{studio.email}</a>
      </footer>

      <Dialog
        visible={!!open}
        onHide={() => setOpen(null)}
        header={open?.name}
        className="mn-dialog"
        style={{ width: 'min(640px, calc(100vw - 32px))', '--c': open?.colour, '--a': open?.accent } as CSSProperties}
        dismissableMask
      >
        {open && (
          <div className="mn-dialog-body">
            <p className="mn-dialog-summary">{open.summary}</p>
            <p>{open.description}</p>
            <ul>
              {open.highlights.map((h) => (
                <li key={h}>
                  <i className="pi pi-check-circle" aria-hidden /> {h}
                </li>
              ))}
            </ul>
            <p className="mn-dialog-meta">
              <strong>Platforms</strong> {open.platforms.join(' · ')}
              <br />
              <strong>Built with</strong> {open.stack.join(' · ')}
            </p>
            <a className="p-button mn-dialog-visit" href={open.url} target="_blank" rel="noopener">
              Visit {open.host} <i className="pi pi-arrow-up-right" aria-hidden />
            </a>
          </div>
        )}
      </Dialog>
    </div>
  )
}
