import { projects } from './content'

const chantello = projects.find((p) => p.id === 'chantello')

/** A few true numbers about the studio, counted up when they scroll into view */
const stats = [
  { count: projects.length, label: 'products built and run in-house' },
  { count: chantello?.platforms.length ?? 3, label: `platforms for Chantello: ${chantello?.platforms.join(', ').replace(/, ([^,]*)$/, ' and $1') ?? 'web, iPhone and Android'}` },
  { count: 40, suffix: '+', label: 'languages in every UGuide' },
]

/** The White Elephant tree from the logo. Its colour comes from `color` on the <use>. */
function TreeDefs() {
  return (
    <>
      <g id="cx-tree">
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M12 33C13 27 15 23 20 19" strokeWidth="3" />
          <path d="M19 20C29 12 43 10 58 15" strokeWidth="2.5" />
          <path d="M34 13C36 18 37 25 38 33" strokeWidth="2.2" />
        </g>
        <g fill="currentColor">
          <ellipse cx="10" cy="22" rx="7" ry="5" />
          <ellipse cx="23" cy="14" rx="8" ry="5" />
          <ellipse cx="38" cy="10" rx="9" ry="4.5" />
          <ellipse cx="53" cy="14" rx="7" ry="4" />
          <ellipse cx="46" cy="22" rx="6" ry="3.5" />
        </g>
      </g>
      <g id="cx-far" fill="currentColor">
        {[
          [40, 246, 26, 7], [86, 244, 18, 9], [150, 247, 30, 6], [230, 245, 16, 8], [300, 247, 34, 6], [365, 244, 14, 9],
          [840, 246, 26, 7], [900, 243, 20, 10], [975, 247, 36, 6], [1050, 245, 18, 8], [1120, 247, 30, 6], [1180, 245, 16, 8],
        ].map(([cx, cy, rx, ry]) => (
          <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} />
        ))}
      </g>
    </>
  )
}

/**
 * Under the hero: the farm's flat Riverina horizon with the logo's tree. As the page scrolls the water rises up the
 * trunk and its reflection ripples with scroll speed, then the water runs into a navy band of studio numbers.
 */
export function Catchment() {
  return (
    <div className="hb-catchment">
      <svg className="hb-land" data-fx="catchment" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden>
        <defs>
          <linearGradient id="cx-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b3d63" />
            <stop offset="0.55" stopColor="#14213d" />
            <stop offset="1" stopColor="#14213d" />
          </linearGradient>
          <filter id="cx-ripple" x="-5%" y="-5%" width="110%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.08" numOctaves={2} seed={4} />
            <feDisplacementMap data-part="disp" in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <clipPath id="cx-below">
            <rect data-part="clip" x="0" y="250" width="1200" height="60" />
          </clipPath>
          <TreeDefs />
        </defs>
        <rect x="-10" y="249" width="1220" height="3" fill="#e6e3dc" />
        <use href="#cx-far" style={{ color: '#14213d' }} opacity="0.22" />
        <g transform="translate(445 85) scale(5)" style={{ color: '#14213d' }}>
          <use href="#cx-tree" />
        </g>
        <rect data-part="water" x="0" y="250" width="1200" height="60" fill="url(#cx-water)" />
        <g clipPath="url(#cx-below)">
          <g data-part="reflect" filter="url(#cx-ripple)" opacity="0.55" transform="translate(0 500) scale(1 -1)">
            <g transform="translate(445 85) scale(5)" style={{ color: '#7d8fb5' }}>
              <use href="#cx-tree" />
            </g>
            <use href="#cx-far" style={{ color: '#7d8fb5' }} opacity="0.5" />
          </g>
        </g>
        <rect data-part="gold" x="0" y="248" width="1200" height="4" fill="#e9a23b" />
      </svg>
      <div className="hb-stats-band">
        <div className="hb-stats" data-fx="counts">
          {stats.map((s) => (
            <div key={s.label} className="hb-stat">
              <b data-count={s.count} data-suffix={s.suffix}>
                {s.count}
                {s.suffix}
              </b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
