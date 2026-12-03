import { googlePlayBadge, projects, verifications } from './content'
import './credentials.css'

/** A strip of trust signals under the hero: store availability, and Google and Microsoft verification. */
export function Credentials() {
  const play = projects.flatMap((p) => (p.stores ?? []).filter((s) => s.store === 'google-play' && s.url).map((s) => ({ p, url: s.url! })))
  const soon = projects.filter((p) => p.stores?.some((s) => s.store === 'app-store' && !s.url))

  return (
    <section className="hb-creds" aria-label="Credentials">
      <div className="hb-creds-row">
        {play.map(({ p, url }) => (
          <a key={p.id} className="hb-cred hb-cred-store" href={url} target="_blank" rel="noopener">
            <img src={googlePlayBadge} alt={`Get ${p.name} on Google Play`} width={155} height={60} />
            <span>
              <strong>{p.name} is live</strong>
              <small>on Google Play</small>
            </span>
          </a>
        ))}
        {soon.map((p) => (
          <div key={p.id} className="hb-cred">
            <i className="pi pi-mobile" aria-hidden />
            <span>
              <strong>{p.name} for iPhone</strong>
              <small>Coming soon to the App Store</small>
            </span>
          </div>
        ))}
        {verifications.map((v) => (
          <div key={v.title} className="hb-cred">
            <i className={v.icon} aria-hidden />
            <span>
              <strong>{v.title}</strong>
              <small>{v.detail}</small>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
