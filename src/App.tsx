import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Heart, Moon, Sun } from 'lucide-react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CollectionPage } from './CollectionPage'
import { ArchivePage, EraPage } from './ArchiveExtras'
import { AlbumsPage, Home, MemberPage, MembersPage, MissingPage, TimelinePage } from './Pages'
import { IntroRevealedProvider, ParcelIntro } from './ParcelIntro'
import { officialSite, officialYouTube, profileSource, releases } from './data'
import { EyesHeart, SectionLink, SourceLink } from './ui'

const navigation = [
  ['/', '首页'],
  ['/members', '成员'],
  ['/albums', '专辑'],
  ['/timeline', '时间线'],
  ['/archive', '资料'],
]

const collectionNavigation = [
  ['/fancams', '舞台直拍'],
  ['/gallery', '照片墙'],
]

type Theme = 'light' | 'dark'
const themeKey = 'hearts2hearts-theme'

function defaultTheme(): Theme {
  try {
    const saved = localStorage.getItem(themeKey)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // A blocked preference store still allows the current tab's theme to change.
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function AlbumRoute() {
  const { key, pathname, search, hash, state } = useLocation()
  const navigate = useNavigate()
  const closing = useRef(false)
  const params = new URLSearchParams(search)
  const requestedRelease = params.get('release')
  const selected = releases.find(({ id }) => id === requestedRelease)?.id
  const requestedYear = params.get('year')
  const year = requestedYear && releases.some(({ date }) => date.slice(0, 4) === requestedYear) ? requestedYear : 'all'
  const requestedCategory = params.get('category')
  const category = requestedCategory === 'comeback' || requestedCategory === 'other' ? requestedCategory : 'all'
  const origin: { id?: unknown; scrollY?: unknown } | undefined = state?.album
  const listScroll = origin?.id === selected && typeof origin?.scrollY === 'number' ? origin.scrollY : undefined

  useEffect(() => { closing.current = false }, [key])

  function updateParams(key: 'year' | 'category' | 'release', value: string | null, fromCard?: { id: string; scrollY: number }) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    navigate({ pathname, search: next.toString(), hash }, { replace: !fromCard, state: fromCard ? { album: fromCard } : null })
  }

  return <AlbumsPage selected={selected} year={year} category={category} listScroll={listScroll}
    onYearChange={(value) => updateParams('year', value === 'all' ? null : value)}
    onCategoryChange={(value) => updateParams('category', value === 'all' ? null : value)}
    onOpen={(id) => updateParams('release', id, { id, scrollY: window.scrollY })}
    onClose={() => {
      if (listScroll === undefined) updateParams('release', null)
      else if (!closing.current) {
        closing.current = true
        navigate(-1)
      }
    }} />
}

function SiteNavigation() {
  const { key, pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const disclosure = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const collectionActive = collectionNavigation.some(([path]) => path === pathname)

  useEffect(() => {
    if (disclosure.current?.contains(document.activeElement)) trigger.current?.focus()
    setOpen(false)
  }, [key])

  useEffect(() => {
    if (!open) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !disclosure.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  function closeAndRestoreFocus() {
    trigger.current?.focus()
    setOpen(false)
  }

  return <nav className="site-nav" aria-label="主要导航">
    {navigation.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
    <div className="nav-disclosure" ref={disclosure} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        event.stopPropagation()
        closeAndRestoreFocus()
      }
    }}>
      <button className={`nav-trigger${collectionActive ? ' active' : ''}`} ref={trigger} type="button" aria-expanded={open} aria-controls="collection-nav" onClick={() => setOpen(!open)}>
        影像 <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div className="nav-panel" id="collection-nav" hidden={!open}>
        {collectionNavigation.map(([to, label]) => <NavLink key={to} to={to} onClick={closeAndRestoreFocus}>{label}</NavLink>)}
      </div>
    </div>
  </nav>
}

export function App() {
  const [theme, setTheme] = useState(defaultTheme)
  const [introOpen, setIntroOpen] = useState(() => {
    try { return localStorage.getItem('h2h-parcel-opened') !== '1' } catch { return true }
  })
  const wasIntroOpen = useRef(introOpen)
  const { pathname, search, hash } = useLocation()
  const archiveSearch = pathname === '/archive' ? search : ''

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171420' : '#faf8ff')
  }, [theme])

  useEffect(() => {
    if (!introOpen) return
    const root = document.documentElement
    const scrollbarWidth = window.innerWidth - root.clientWidth
    const prevOverflow = root.style.overflow
    const prevPaddingRight = root.style.paddingRight
    root.style.overflow = 'hidden'
    if (scrollbarWidth > 0) root.style.paddingRight = `${scrollbarWidth}px`
    return () => {
      root.style.overflow = prevOverflow
      root.style.paddingRight = prevPaddingRight
    }
  }, [introOpen])

  useEffect(() => {
    if (wasIntroOpen.current && !introOpen) {
      wasIntroOpen.current = false
      const hashTarget = hash ? document.getElementById(hash.slice(1)) : null
      if (hashTarget) hashTarget.scrollIntoView()
      if (!document.querySelector('dialog[open]')) {
        document.getElementById('main')?.focus({ preventScroll: true })
      }
    }
  }, [introOpen, hash])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, archiveSearch, hash])

  useEffect(() => {
    const section = [...navigation, ...collectionNavigation].find(([path]) => path !== '/' && (pathname === path || pathname.startsWith(`${path}/`)))
    document.title = section ? `${section[1]} · Hearts2Hearts` : 'Hearts2Hearts · Fan Archive'
  }, [pathname])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try { localStorage.setItem(themeKey, next) } catch { /* The new theme is still active in this tab. */ }
  }

  return <IntroRevealedProvider value={!introOpen}>
    <div className="app-shell" inert={introOpen}>
      <SectionLink id="main" className="skip-link">跳到主要内容</SectionLink>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Hearts2Hearts 首页">
            <EyesHeart />
            <span><strong>Hearts2Hearts</strong><small>FAN ARCHIVE</small></span>
          </Link>
          <SiteNavigation />
          <button className="theme-toggle" type="button" aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'} title={theme === 'light' ? '深色模式' : '浅色模式'} onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <main className="main-shell" id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/members/:memberId" element={<MemberPage />} />
          <Route path="/albums" element={<AlbumRoute />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/timeline/:releaseId" element={<EraPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/fancams" element={<CollectionPage key="fancam" kind="fancam" />} />
          <Route path="/gallery" element={<CollectionPage key="photo" kind="photo" />} />
          <Route path="/backup" element={<Navigate to="/fancams" replace />} />
          <Route path="*" element={<MissingPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div><Link className="footer-brand" to="/"><Heart size={15} aria-hidden="true" /> Hearts2Hearts</Link><p>个人粉丝档案 · 图片与音乐权益归原权利方所有</p></div>
          <div className="footer-links"><Link className="text-link" to="/archive">资料</Link><SourceLink href={profileSource}>成员资料</SourceLink><SourceLink href={officialSite}>日本官网</SourceLink><SourceLink href={officialYouTube}>官方 YouTube</SourceLink></div>
        </div>
      </footer>
    </div>
    {introOpen && <ParcelIntro onComplete={() => {
      try { localStorage.setItem('h2h-parcel-opened', '1') } catch { /* Tab state still dismisses the intro. */ }
      setIntroOpen(false)
    }} />}
  </IntroRevealedProvider>
}
