import type { CSSProperties } from 'react'
import { Accordion, AccordionTab } from 'primereact/accordion'
import { Button } from 'primereact/button'
import { TabView, TabPanel } from 'primereact/tabview'
import { projects, studio, year } from '../content'
import './outback.css'

/** Option C: warm and crafted. Gum-leaf green, wattle gold, a serif voice, projects in tabs. */
export function Outback() {
  return (
    <div className="ob">
      <header className="ob-bar">
        <a href="#top" className="ob-logo">
          Corunna <em>Developers</em>
        </a>
        <a className="ob-bar-link" href={`mailto:${studio.email}`}>
          Get in touch <i className="pi pi-arrow-right" aria-hidden />
        </a>
      </header>

      <section className="ob-hero" id="top">
        <div className="ob-sun" aria-hidden />
        <p className="ob-kicker">Independent software studio · Australia</p>
        <h1>
          Small studio.
          <br />
          <em>Big-hearted</em> software.
        </h1>
        <p className="ob-lead">{studio.intro}</p>
        <Button label="Meet our products" icon="pi pi-arrow-down" iconPos="right" rounded onClick={() => document.getElementById('work')?.scrollIntoView()} />
        <svg className="ob-ridge" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden>
          <path d="M0 140V90l120-30 110 40 160-70 140 55 120-35 170 60 150-80 140 50 130-30 200 40v50z" fill="#2f6b4f" opacity="0.18" />
          <path d="M0 140v-30l180-40 150 45 200-55 180 50 160-35 190 45 140-30 240 40v10z" fill="#2f6b4f" opacity="0.35" />
        </svg>
      </section>

      <section className="ob-work" id="work">
        <h2>Our products</h2>
        <TabView className="ob-tabs">
          {projects.map((p) => (
            <TabPanel
              key={p.id}
              header={
                <span className="ob-tab-head">
                  <img src={p.logo} alt="" /> {p.name}
                </span>
              }
            >
              <div className="ob-panel" style={{ '--c': p.colour, '--a': p.accent, '--ink': p.ink } as CSSProperties}>
                <div className="ob-panel-text">
                  <span className="ob-cat">{p.category}</span>
                  <h3>{p.summary}</h3>
                  <p>{p.description}</p>
                  <a className="p-button p-button-rounded ob-visit" href={p.url} target="_blank" rel="noopener">
                    Visit {p.host} <i className="pi pi-arrow-up-right" aria-hidden />
                  </a>
                </div>
                <aside className="ob-card">
                  <img src={p.logo} alt={`${p.name} logo`} />
                  <h4>What it does</h4>
                  <ul>
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <h4>Where it runs</h4>
                  <p>{p.platforms.join(', ')}</p>
                  <h4>Built with</h4>
                  <p>{p.stack.join(', ')}</p>
                </aside>
              </div>
            </TabPanel>
          ))}
        </TabView>
      </section>

      <section className="ob-how">
        <div>
          <h2>How we work</h2>
          <p>A small team that builds, ships and looks after everything it makes.</p>
        </div>
        <Accordion activeIndex={0} className="ob-accordion">
          {studio.principles.map((pr) => (
            <AccordionTab
              key={pr.title}
              header={
                <span className="ob-acc-head">
                  <i className={pr.icon} aria-hidden /> {pr.title}
                </span>
              }
            >
              <p>{pr.text}</p>
            </AccordionTab>
          ))}
        </Accordion>
      </section>

      <footer className="ob-footer">
        <h2>
          Let's make something <em>useful</em>.
        </h2>
        <a className="ob-mail" href={`mailto:${studio.email}`}>
          {studio.email}
        </a>
        <p>
          © {year} {studio.legalName} · Made in Australia
        </p>
      </footer>
    </div>
  )
}
