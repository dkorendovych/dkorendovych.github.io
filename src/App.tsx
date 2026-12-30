import { useRef, type ComponentType, type SyntheticEvent } from 'react'
import Home from './portfolio/home'
import AlternateHome from './portfolio/alternate-home'
import DataCatalog from './portfolio/data-catalog'
import CrmConsolidation from './portfolio/crm-consolidation'
import InvestmentTool from './portfolio/investment-tool'
import RealEstate from './portfolio/real-estate'
import DesignSystem from './portfolio/design-system'
import CatalogPrototype from './portfolio/catalog-prototype'
import InvestmentPrototype from './portfolio/investment-prototype'
import { useAppearance } from './portfolio/interactions'

const routes: Record<string, { title: string; Page: ComponentType }> = {
  '/': { title: 'Portfolio 2026', Page: Home },
  '/home_old': { title: 'Portfolio', Page: AlternateHome },
  '/case-1': { title: 'Data Catalog', Page: DataCatalog },
  '/case-2': { title: 'Investment Tool', Page: InvestmentTool },
  '/case-3': { title: 'Real Estate Platform', Page: RealEstate },
  '/case-4': { title: 'Design System', Page: DesignSystem },
  '/case-5': { title: 'CRM Consolidation', Page: CrmConsolidation },
  '/prototype-1': { title: 'Data Catalog Prototype', Page: CatalogPrototype },
  '/prototype-2': { title: 'Investment Tool Prototype', Page: InvestmentPrototype },
}

function handleImageError(event: SyntheticEvent<HTMLElement>) {
  if (!(event.target instanceof HTMLImageElement) || event.target.dataset.failed) return
  const image = event.target
  image.dataset.failed = 'true'
  image.alt ||= 'Image unavailable'
  image.className = 'absolute inset-0 size-full bg-neutral-100 object-contain'
  image.src = '/portfolio-media/image-unavailable.svg'
}

export default function App() {
  const route = routes[window.location.pathname.replace(/\/+$/, '') || '/']
  const main = useRef<HTMLElement>(null)
  useAppearance(main)
  if (!route) {
    return <main className="grid min-h-dvh place-content-center gap-4 bg-[#f7f7f7] p-6 text-[#242424]">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <a className="inline-flex min-h-11 items-center underline" href="/">Back to portfolio</a>
    </main>
  }
  document.title = route.Page === Home ? 'Dmytro Korendovych UX UI Product Designer' : `${route.title} — Dmytro Korendovych`
  return <main ref={main} className="min-h-dvh min-w-0 overflow-x-clip" onErrorCapture={handleImageError}><route.Page /></main>
}
