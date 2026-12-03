import type { CSSProperties } from 'react'
import { projects } from './content'
import { ProjectText, WindowBody } from './ProjectText'

const chantello = projects.find((p) => p.id === 'chantello')

/**
 * The Work section on wide screens: one browser window stays pinned while the products scroll past, changing its
 * colours and typing each address. Chantello's phone slides in beside it. On narrow screens, and for visitors who
 * prefer reduced motion, the plain product rows show instead (see scrollfx.css).
 */
export function ProductStory() {
  return (
    <div className="hb-story" data-fx="story">
      <div className="hb-story-pin">
        <div className="hb-story-texts">
          {projects.map((p) => (
            <div
              key={p.id}
              className="hb-story-text"
              data-story-text
              data-host={p.host}
              data-colour={p.colour}
              style={{ '--c': p.colour, '--a': p.accent, '--ink': p.ink } as CSSProperties}
            >
              <ProjectText project={p} />
            </div>
          ))}
          <div className="hb-story-rail" aria-hidden>
            {projects.map((p) => (
              <span key={p.id}>
                <i data-story-rail />
              </span>
            ))}
          </div>
        </div>
        <div className="hb-story-stage" aria-hidden>
          <div className="hb-window">
            <div className="hb-window-bar">
              <span />
              <span />
              <span />
              <em data-story-url>{projects[0].host}</em>
            </div>
            <div className="hb-story-bodies">
              {projects.map((p) => (
                <WindowBody
                  key={p.id}
                  project={p}
                  data-story-body
                  style={{ '--c': p.colour, '--a': p.accent, '--ink': p.ink } as CSSProperties}
                />
              ))}
            </div>
          </div>
          {chantello && (
            <div className="hb-story-phone" data-story-phone>
              <div>
                <img src={chantello.logo} alt="" />
                <b>{chantello.name}</b>
                {chantello.platforms
                  .filter((pl) => pl !== 'Web')
                  .map((pl) => (
                    <span key={pl}>{pl}</span>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
