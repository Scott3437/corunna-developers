import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { DeleteAccount, Overview, Privacy, Support, Terms } from './Pages'
import type { PageId } from './game'

const pageComponents: Record<PageId, () => ReactNode> = {
  home: Overview,
  support: Support,
  privacy: Privacy,
  terms: Terms,
  'delete-account': DeleteAccount,
}

/** Renders a Rallyreign page to HTML at build time (see scripts/prerender.mjs), so each URL works without JavaScript. */
export function render(page: PageId) {
  const Page = pageComponents[page]
  return renderToStaticMarkup(<Page />)
}
