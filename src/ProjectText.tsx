import { Chip } from 'primereact/chip'
import { Tag } from 'primereact/tag'
import type { CSSProperties, HTMLAttributes } from 'react'
import type { Project } from './content'
import { ProjectLinks } from './ProjectLinks'

/** A product's name, story, highlights and link: the text column of its row on the Work section. */
export function ProjectText({ project: p }: { project: Project }) {
  return (
    <>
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
    </>
  )
}

/** The coloured body of a product's browser window: logo, name, summary and platforms (which pop in as it arrives) */
export function WindowBody({ project: p, ...rest }: { project: Project } & HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="hb-window-body" {...rest}>
      <img src={p.logo} alt={`${p.name} logo`} />
      <strong>{p.name}</strong>
      <span>{p.summary}</span>
      <div className="hb-platforms">
        {p.platforms.map((pl, i) => (
          <span key={pl} style={{ '--n': i } as CSSProperties}>
            {pl}
          </span>
        ))}
      </div>
    </div>
  )
}
