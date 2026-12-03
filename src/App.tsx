import { useEffect, useState } from 'react'
import { SelectButton } from 'primereact/selectbutton'
import { Harbour } from './designs/Harbour'
import { Midnight } from './designs/Midnight'
import { Outback } from './designs/Outback'

/**
 * Design previews: the same content in three designs, switched with the bar at the bottom
 * (or ?design=harbour|midnight|outback). Once one is chosen, the others and the bar go.
 */
const designs = [
  { value: 'harbour', label: 'A · Harbour' },
  { value: 'midnight', label: 'B · Midnight' },
  { value: 'outback', label: 'C · Outback' },
] as const
type Design = (typeof designs)[number]['value']

function fromUrl(): Design {
  const asked = new URLSearchParams(window.location.search).get('design') ?? window.location.hash.slice(1)
  return designs.find((d) => d.value === asked)?.value ?? 'harbour'
}

export function App() {
  const [design, setDesign] = useState<Design>(fromUrl)

  useEffect(() => {
    document.documentElement.dataset.design = design
    try {
      history.replaceState(null, '', `#${design}`)
    } catch {
      // Some previews don't allow changing the address: the switcher still works
    }
    window.scrollTo({ top: 0 })
  }, [design])

  return (
    <>
      {design === 'harbour' && <Harbour />}
      {design === 'midnight' && <Midnight />}
      {design === 'outback' && <Outback />}
      <div className="design-switcher" role="region" aria-label="Design options">
        <span className="design-switcher-label">Design</span>
        <SelectButton
          value={design}
          options={[...designs]}
          onChange={(e) => e.value && setDesign(e.value as Design)}
          allowEmpty={false}
        />
      </div>
    </>
  )
}
