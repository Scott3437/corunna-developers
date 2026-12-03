/**
 * Scroll effects for the Harbour page. One requestAnimationFrame loop reads scroll position and writes CSS custom
 * properties (and a few SVG attributes); the look of each effect lives in scrollfx.css. The loop only runs while the
 * page is moving, and nothing starts for visitors whose device asks for reduced motion.
 *
 * Elements opt in with data-fx="...":
 *   waterline  header progress line
 *   hero       hero section (headline sweep, text lift, tiles fan)
 *   catchment  the landscape SVG (water rises, reflection ripples with scroll speed)
 *   counts     container whose [data-count] numbers tick up once in view
 *   reveal     container that gets .is-in once in view (credentials badges flip in)
 *   story      the pinned product story
 *   tilt       a product row whose window assembles as it arrives
 *   stack      the studio principles that stack like cards
 *   contact    the contact card that unfolds to full width
 */

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))

export function reducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function startScrollEffects(root: HTMLElement): () => void {
  if (reducedMotion()) return () => {}
  root.classList.add('fx-on')

  const one = (k: string) => root.querySelector<HTMLElement>(`[data-fx="${k}"]`)
  const all = (k: string) => [...root.querySelectorAll<HTMLElement>(`[data-fx="${k}"]`)]

  const waterline = one('waterline')
  const hero = one('hero')
  const sweep = hero?.querySelector<HTMLElement>('em')
  const land = root.querySelector<SVGSVGElement>('svg[data-fx="catchment"]')
  const sv = (id: string) => land?.querySelector<SVGElement>(`[data-part="${id}"]`)
  const water = sv('water'), gold = sv('gold'), clip = sv('clip'), reflect = sv('reflect'), disp = sv('disp')
  const counts = all('counts')
  // The credentials strip (Credentials.tsx) opts in by its class, so that file needs no changes
  const reveals = [...all('reveal'), ...root.querySelectorAll<HTMLElement>('.hb-creds')]
  const story = one('story')
  const storyTexts = story ? [...story.querySelectorAll<HTMLElement>('[data-story-text]')] : []
  const storyBodies = story ? [...story.querySelectorAll<HTMLElement>('[data-story-body]')] : []
  const storyRail = story ? [...story.querySelectorAll<HTMLElement>('[data-story-rail]')] : []
  const storyUrl = story?.querySelector<HTMLElement>('[data-story-url]')
  const storyPhone = story?.querySelector<HTMLElement>('[data-story-phone]')
  const tilts = all('tilt')
  const stack = one('stack')
  const cards = stack ? ([...stack.children] as HTMLElement[]) : []
  const contact = one('contact')
  const contactWords = contact ? [...contact.querySelectorAll<HTMLElement>('[data-word]')] : []

  // Counts and reveals happen once, when they first come into view
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        e.target.classList.add('is-in')
        if (e.target.matches('[data-fx="counts"]')) tickUp(e.target as HTMLElement)
      }
    },
    { rootMargin: '0px 0px -20% 0px' },
  )
  ;[...counts, ...reveals].forEach((el) => io.observe(el))
  counts.forEach((el) => el.querySelectorAll<HTMLElement>('[data-count]').forEach((n) => (n.textContent = '0')))

  let vh = innerHeight
  let lastY = scrollY
  let vel = 0
  let raf = 0
  let activeStory = -1
  let typer = 0

  function typeUrl(s: string) {
    if (!storyUrl) return
    clearInterval(typer)
    let i = 0
    storyUrl.textContent = ''
    typer = window.setInterval(() => {
      storyUrl.textContent = s.slice(0, ++i)
      if (i >= s.length) clearInterval(typer)
    }, 38)
  }

  const inView = (r: DOMRect, margin = 0) => r.bottom > -margin && r.top < vh + margin

  function frame() {
    const y = scrollY
    vel = vel * 0.88 + (y - lastY) * 0.12
    lastY = y
    const speed = Math.abs(vel)

    if (waterline) {
      const max = document.documentElement.scrollHeight - vh
      waterline.style.transform = `scaleX(${max > 0 ? clamp(y / max).toFixed(4) : 0})`
    }

    if (hero) {
      hero.style.setProperty('--hp', clamp(y / (vh * 0.9)).toFixed(4))
      sweep?.style.setProperty('--sweep', `${((y * 0.12) % 200).toFixed(1)}%`)
    }

    if (land && water && gold && clip && reflect && disp) {
      const r = land.getBoundingClientRect()
      if (inView(r)) {
        const p = clamp((vh - r.top) / (vh + r.height * 0.2))
        const w = 262 - p * 118
        water.setAttribute('y', w.toFixed(1))
        water.setAttribute('height', (310 - w).toFixed(1))
        gold.setAttribute('y', (w - 2).toFixed(1))
        clip.setAttribute('y', w.toFixed(1))
        clip.setAttribute('height', (310 - w).toFixed(1))
        reflect.setAttribute('transform', `translate(0 ${(2 * w).toFixed(1)}) scale(1 -1)`)
        disp.setAttribute('scale', (4 + Math.min(speed * 0.9, 26)).toFixed(1))
      }
    }

    if (story && story.offsetParent) {
      const r = story.getBoundingClientRect()
      const p = clamp(-r.top / (r.height - vh))
      // Hold each product, then move quickly to the next
      const raw = clamp(p * 3.2 - 0.6, 0, 2)
      const base = Math.min(Math.floor(raw), 1)
      const pos = base + clamp((raw - base - 0.3) / 0.4)
      storyTexts.forEach((el, i) => {
        const d = pos - i
        const o = clamp(1 - Math.abs(d) * 2)
        el.style.setProperty('--o', o.toFixed(3))
        el.style.setProperty('--ty', `${(-d * 70).toFixed(1)}px`)
        el.toggleAttribute('inert', o < 0.5)
        storyBodies[i]?.style.setProperty('--o', clamp(1 - Math.abs(d)).toFixed(3))
        storyRail[i]?.style.setProperty('--f', clamp(pos - i + 0.5).toFixed(3))
      })
      storyPhone?.style.setProperty('--ph', clamp(1 - pos * 2.2).toFixed(3))
      const a = Math.round(pos)
      if (a !== activeStory) {
        activeStory = a
        const el = storyTexts[a]
        typeUrl(el?.dataset.host ?? '')
        story.style.setProperty('--wash', el?.dataset.colour ?? 'transparent')
      }
    }

    tilts.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      if (!inView(r, vh * 0.2)) return
      const p = clamp((vh - r.top) / (vh * 0.75))
      el.style.setProperty('--p', p.toFixed(3))
      el.style.setProperty('--dir', i % 2 ? '1' : '-1')
      el.classList.toggle('is-in', p > 0.7)
    })

    cards.forEach((c, i) => {
      const next = cards[i + 1]
      if (!next) return
      const a = c.getBoundingClientRect()
      const b = next.getBoundingClientRect()
      c.style.setProperty('--cv', clamp((a.bottom - b.top) / a.height).toFixed(3))
    })

    if (contact) {
      const r = contact.getBoundingClientRect()
      if (inView(r)) {
        const p = clamp((vh - r.top) / (vh * 0.7))
        contact.style.setProperty('--cp', clamp(p * 1.3 - 0.2).toFixed(3))
        contactWords.forEach((w, i) => w.style.setProperty('--wo', clamp(p * 1.6 - 0.3 - i * 0.07).toFixed(3)))
      }
    }

    // Keep going while the page moves and the ripples settle; stop when still
    if (speed > 0.05) raf = requestAnimationFrame(frame)
    else raf = 0
  }

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }
  const onResize = () => {
    vh = innerHeight
    activeStory = -1
    kick()
  }
  addEventListener('scroll', kick, { passive: true })
  addEventListener('resize', onResize)
  kick()

  return () => {
    removeEventListener('scroll', kick)
    removeEventListener('resize', onResize)
    cancelAnimationFrame(raf)
    clearInterval(typer)
    io.disconnect()
    root.classList.remove('fx-on')
  }
}

/** Counts each [data-count] inside el up from zero, adding data-suffix at the end */
function tickUp(el: HTMLElement) {
  const nums = [...el.querySelectorAll<HTMLElement>('[data-count]')]
  const t0 = performance.now()
  const step = (now: number) => {
    const k = clamp((now - t0) / 1400)
    const e = 1 - Math.pow(1 - k, 3)
    nums.forEach((n) => (n.textContent = `${Math.round(e * Number(n.dataset.count))}${k === 1 ? (n.dataset.suffix ?? '') : ''}`))
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
