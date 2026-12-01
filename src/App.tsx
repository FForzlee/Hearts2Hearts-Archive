import { useEffect, useState } from 'react'
import { Heart, Moon, Sun } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { CollectionPage } from './CollectionPage'
import { ArchivePage, EraPage } from './ArchiveExtras'
import { BackupPage } from './BackupPage'
import { AlbumsPage, Home, MemberPage, MembersPage, MissingPage, TimelinePage } from './Pages'
import { officialSite, officialYouTube, profileSource } from './data'
import { EyesHeart, SectionLink, SourceLink } from './ui'

const navigation = [
  ['/', '首页'],
  ['/members', '成员'],
  ['/albums', '专辑'],
  ['/timeline', '回归时间线'],
  ['/archive', '大事记 · 团综'],
  ['/fancams', '直拍收藏'],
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
  const [search, setSearch] = useSearchParams()
  return <AlbumsPage selected={search.get('release')} onSelect={(id) => setSearch(id ? { release: id } : {}, { replace: true })} />
}

export function App() {
  const [theme, setTheme] = useState(defaultTheme)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171420' : '#faf8ff')
  }, [theme])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const section = navigation.find(([path]) => path === pathname || (path !== '/' && pathname.startsWith(`${path}/`)))
    document.title = pathname === '/backup' ? '收藏备份 · Hearts2Hearts' : section && section[0] !== '/' ? `${section[1]} · Hearts2Hearts` : 'Hearts2Hearts · Fan Archive'
  }, [pathname])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    try { localStorage.setItem(themeKey, next) } catch { /* The new theme is still active in this tab. */ }
  }

  return <>
    <SectionLink id="main" className="skip-link">跳到主要内容</SectionLink>
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Hearts2Hearts 首页">
          <EyesHeart />
          <span><strong>Hearts2Hearts</strong><small>FAN ARCHIVE</small></span>
        </Link>
        <nav className="site-nav" aria-label="主要导航">
          {navigation.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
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
        <Route path="/backup" element={<BackupPage />} />
        <Route path="*" element={<MissingPage />} />
      </Routes>
    </main>
    <footer className="site-footer">
      <div className="footer-inner">
        <div><Link className="footer-brand" to="/"><Heart size={15} aria-hidden="true" /> Hearts2Hearts</Link><p>个人粉丝档案 · 图片与音乐权益归原权利方所有</p></div>
        <div className="footer-links"><Link className="text-link" to="/archive">大事记 · 团综</Link><Link className="text-link" to="/backup">收藏备份</Link><SourceLink href={profileSource}>成员资料</SourceLink><SourceLink href={officialSite}>日本官网</SourceLink><SourceLink href={officialYouTube}>官方 YouTube</SourceLink></div>
      </div>
    </footer>
  </>
}
