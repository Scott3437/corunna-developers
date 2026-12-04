import type { Project } from './content'
import { googlePlayBadge, networkNames } from './content'
import { SocialIcon, VerifierMark } from './SocialIcon'
import './project-links.css'

/** A product's own store badges, verifications and social channels, shown under its description. */
export function ProjectLinks({ project: p }: { project: Project }) {
  if (!p.stores?.length && !p.socials?.length && !p.verifications?.length) return null
  return (
    <div className="hb-proj-links">
      {p.stores?.map((s) =>
        s.store === 'google-play' && s.url ? (
          <a key={s.store} className="hb-store-badge" href={s.url} target="_blank" rel="noopener">
            <img src={googlePlayBadge} alt={`Get ${p.name} on Google Play`} width={145} height={56} />
          </a>
        ) : !s.url ? (
          <span key={s.store} className="hb-store-soon">
            <i className={s.store === 'google-play' ? 'pi pi-android' : 'pi pi-mobile'} aria-hidden />
            <span>
              <small>Coming soon</small>
              <strong>{s.store === 'google-play' ? 'Google Play' : 'App Store'}</strong>
            </span>
          </span>
        ) : null,
      )}
      {p.verifications?.map((v) => (
        <span key={v.title} className="hb-verified">
          <VerifierMark by={v.by} />
          <span>
            <strong>{v.title}</strong>
            <small>{v.detail}</small>
          </span>
        </span>
      ))}
      {p.socials?.length ? (
        <ul className="hb-socials" aria-label={`${p.name} on social media`}>
          {p.socials.map((s) => (
            <li key={s.network}>
              <a href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`${p.name} on ${networkNames[s.network]}`} title={networkNames[s.network]}>
                <SocialIcon network={s.network} />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
