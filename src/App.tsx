import { BookOpen, Compass, LayoutGrid, Search, Settings2, Star } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { catalog, dutyById } from './content/catalog'
import { Discovery } from './Discovery'
import { GuideView } from './GuideView'
import { defaultFilters } from './search'
import { recordVisit, setUnlocks, usePersonalState } from './state'
import type { Preferences } from './state'
import { SelectField } from './ui'

type Route = { screen: 'home' | 'catalog' | 'favorites' | 'missing' } |
  { screen: 'guide'; dutyId: string; bossId?: string; mechanicId?: string }

function getRoute(): Route {
  const parts = window.location.hash.slice(1).split('/').filter(Boolean)
  if (parts[0] === 'catalog') return { screen: 'catalog' }
  if (parts[0] === 'favorites') return { screen: 'favorites' }
  if (parts[0] === 'duty' && parts[1]) {
    try {
      const [dutyId, bossId, mechanicId] = parts.slice(1).map(decodeURIComponent)
      if (dutyId && dutyById.has(dutyId)) return { screen: 'guide', dutyId, bossId, mechanicId }
    } catch { /* An invalid escape should fall back to the missing route. */ }
    return { screen: 'missing' }
  }
  return parts.length ? { screen: 'missing' } : { screen: 'home' }
}

export function App() {
  const [route, setRoute] = useState(getRoute)
  const [state, setState] = usePersonalState()
  const [filters, setFilters] = useState(defaultFilters)
  const [navigationKey, setNavigationKey] = useState(0)
  const settings = useRef<HTMLDetailsElement>(null)
  const duty = route.screen === 'guide' ? dutyById.get(route.dutyId) : undefined
  const pageKey = route.screen === 'guide' ? route.dutyId : route.screen

  useEffect(() => {
    const listener = () => {
      setRoute(getRoute())
      if (settings.current) settings.current.open = false
    }
    window.addEventListener('hashchange', listener)
    return () => window.removeEventListener('hashchange', listener)
  }, [])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pageKey])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = state.preferences.theme
    document.documentElement.dataset.density = state.preferences.density
  }, [state.preferences.theme, state.preferences.density])

  useEffect(() => {
    document.title = duty ? `${duty.name} · FF14 Pocket Guides` : 'FF14 Pocket Guides'
  }, [duty])

  useEffect(() => {
    function closeSettings(event: MouseEvent) {
      if (event.target instanceof Node && !settings.current?.contains(event.target) && settings.current) settings.current.open = false
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && settings.current?.open) {
        settings.current.open = false
        settings.current.querySelector('summary')?.focus()
      }
      if (event.key === '/' && getRoute().screen === 'guide' && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !(event.target instanceof HTMLElement && event.target.closest('input,select,textarea,[contenteditable]'))) {
        event.preventDefault()
        window.location.hash = '#/catalog'
        setNavigationKey(key => key + 1)
      }
    }
    window.addEventListener('click', closeSettings)
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('click', closeSettings)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  function updatePrefs(preferences: Partial<Preferences>) {
    setState(previous => ({ ...previous, preferences: { ...previous.preferences, ...preferences } }))
  }

  function favorite(id: string) {
    setState(previous => ({ ...previous, favorites: previous.favorites.includes(id) ?
      previous.favorites.filter(item => id !== item) : [...previous.favorites, id] }))
  }

  function unlock(ids: string[], value: boolean) {
    setState(previous => setUnlocks(previous, ids, value))
  }

  const onVisit = useCallback((id: string, bossId?: string) => {
    setState(previous => recordVisit(previous, id, bossId))
  }, [setState])

  function focusSearch() {
    window.location.hash = '#/catalog'
    setNavigationKey(key => key + 1)
  }

  return <>
    <a className="skip-link" href="#main-content" onClick={event => {
      event.preventDefault()
      document.getElementById('main-content')?.focus()
    }}>Skip to content</a>
    <header className={`site-header ${route.screen === 'guide' ? 'guide-header' : ''}`}>
      <div className="header-inner shell">
        <a href="#/" className="brand" aria-label="FF14 Pocket Guides home" onClick={() => { setFilters(defaultFilters); setNavigationKey(0) }}>
          <span className="brand-icon"><Compass size={21} strokeWidth={1.6} aria-hidden="true" /></span>
          <span>FF14 <strong>Pocket Guides</strong></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a href="#/" aria-current={route.screen === 'home' ? 'page' : undefined} onClick={() => { setFilters(defaultFilters); setNavigationKey(0) }}><BookOpen size={17} aria-hidden="true" /><span>Home</span></a>
          <a href="#/catalog" aria-current={route.screen === 'catalog' ? 'page' : undefined} onClick={() => { setFilters(defaultFilters); setNavigationKey(0) }}><LayoutGrid size={17} aria-hidden="true" /><span>Catalog</span></a>
          <a href="#/favorites" aria-current={route.screen === 'favorites' ? 'page' : undefined} onClick={() => { setFilters(defaultFilters); setNavigationKey(0) }}><Star size={17} aria-hidden="true" /><span>Favorites</span></a>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button header-search" aria-label="Find a duty" onClick={focusSearch}><Search size={19} /></button>
          <details className="settings" ref={settings}>
            <summary className="icon-button" aria-label="Preferences"><Settings2 size={19} aria-hidden="true" /></summary>
            <div className="settings-panel">
              <h2>Preferences</h2>
              <SelectField label="Theme" value={state.preferences.theme} options={[['dark', 'Dark'], ['light', 'Light'], ['system', 'System']]}
                onChange={theme => theme && updatePrefs({ theme })} />
              <SelectField label="Density" value={state.preferences.density} options={[['comfortable', 'Comfortable'], ['compact', 'Compact']]}
                onChange={density => density && updatePrefs({ density })} />
              <SelectField label="Animation playback" value={state.preferences.playback} options={[['auto', 'Autoplay'], ['manual', 'Manual']]}
                onChange={playback => playback && updatePrefs({ playback })} />
            </div>
          </details>
        </div>
      </div>
    </header>

    <main id="main-content" tabIndex={-1}>
      {route.screen === 'guide' && duty ? <GuideView key={duty.id} duty={duty} bossId={route.bossId} linkedMechanic={route.mechanicId}
        state={state} favorite={() => favorite(duty.id)} unlock={value => unlock([duty.id], value)} updatePrefs={updatePrefs} onVisit={onVisit} onSearch={focusSearch} /> :
        route.screen === 'missing' ? <div className="shell"><section className="empty-state"><Compass aria-hidden="true" /><h1>Duty page unavailable</h1><a className="button secondary" href="#/catalog">Browse catalog</a></section></div> :
        route.screen !== 'guide' ? <Discovery key={route.screen} view={route.screen} state={state} filters={filters} setFilters={setFilters} favorite={favorite} unlock={unlock} navigationKey={navigationKey} /> : null}
    </main>

    <footer className="site-footer shell">
      <span>FF14 Pocket Guides</span>
      <p>Unofficial fan project. Final Fantasy XIV belongs to Square Enix.</p>
      <a href="#/catalog">{catalog.length} duties in the MVP catalog</a>
    </footer>
  </>
}
