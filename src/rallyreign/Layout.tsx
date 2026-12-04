import type { ReactNode } from 'react'
import corunnaMark from '../assets/corunna-mark.svg'
import { studio } from '../content'
import { game, pages, type PageId } from './game'

interface Props {
  page: PageId
  title: string
  /** Shows the "pending legal review" notice under the title */
  draft?: boolean
  updated?: string
  intro?: ReactNode
  children: ReactNode
}

/** The Harbour look for a Rallyreign info page: the studio header, a readable column of text and the footer. */
export function Layout({ page, title, draft, updated, intro, children }: Props) {
  return (
    <div className="hb rr">
      <header className="hb-bar">
        <a className="hb-logo" href="/">
          <img className="hb-logo-mark" src={corunnaMark} alt="" />
          <span className="hb-logo-text">
            <strong>Corunna</strong>
            <small>Developers</small>
          </span>
        </a>
        <nav className="hb-nav" aria-label="Main">
          <a href="/#work">Work</a>
          <a href="/#studio">Studio</a>
          <a className="rr-bar-mail" href={`mailto:${studio.email}`}>
            Contact
          </a>
        </nav>
      </header>

      <main className="rr-main">
        <nav className="rr-tabs" aria-label={game.name}>
          {pages.map((p) => (
            <a key={p.id} href={p.path} aria-current={p.id === page ? 'page' : undefined}>
              {p.label}
            </a>
          ))}
        </nav>

        <p className="hb-eyebrow">{game.name}</p>
        <h1>{title}</h1>
        {updated && <p className="rr-updated">Last updated {updated}</p>}
        {draft && (
          <div className="rr-draft" role="note">
            <i className="pi pi-exclamation-triangle" aria-hidden />
            <div>
              <strong>Draft – pending legal review</strong>
              <span>This document is a draft and may change before it is final. If you have a question about it, email {studio.email}.</span>
            </div>
          </div>
        )}
        {intro && <div className="rr-intro">{intro}</div>}
        <article className="rr-body">{children}</article>
      </main>

      <footer className="hb-footer">
        <span>
          © {game.copyrightYear} {studio.legalName} · {game.address}
        </span>
        <a href={`mailto:${studio.email}`}>{studio.email}</a>
      </footer>
    </div>
  )
}

/** A link to the support email, written out so it reads well when printed */
export function Email() {
  return <a href={`mailto:${studio.email}`}>{studio.email}</a>
}
