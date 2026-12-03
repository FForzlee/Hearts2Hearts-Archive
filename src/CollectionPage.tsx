import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Film, ImageIcon, Play, Search, SlidersHorizontal, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { displayDate, members, releases } from './data'
import { getMediaByKind, webUrl, type MediaKind } from './mediaCatalog'
import { CollectionImage, Heading, PhotoLightbox, SourceLink } from './ui'

const settings = {
  fancam: { title: '舞台直拍', english: 'Stage', accent: 'Archive', thing: '直拍', description: '按成员与回归时期浏览精选舞台直拍与官方视频出处。', icon: Film },
  photo: { title: '照片墙', english: 'Photo', accent: 'Wall', thing: '照片', description: '按成员与回归时期浏览团体宣传照、概念照与个人肖像。', icon: ImageIcon },
}

const remixReleaseIds = new Set(['focus-remixes', 'chase-remixes', 'rude-remixes'])

function useNarrowGrid() {
  const [narrow, setNarrow] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(max-width: 680px)').matches : false))
  useEffect(() => {
    const media = window.matchMedia('(max-width: 680px)')
    const onChange = () => setNarrow(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return narrow
}

function MemberSelect({ value, onChange, firstOption }: { value: string; onChange: (value: string) => void; firstOption: string }) {
  return <span className="select-wrap">
    <select aria-label="成员" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{firstOption}</option>
      {members.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
    </select>
    <ChevronDown aria-hidden="true" size={16} />
  </span>
}

export function CollectionPage({ kind }: { kind: MediaKind }) {
  const content = settings[kind]
  const Icon = content.icon
  const availableReleases = kind === 'fancam' ? releases.filter((release) => !remixReleaseIds.has(release.id)) : releases
  const [params, setParams] = useSearchParams()
  const member = members.find((person) => person.id === params.get('member'))?.id ?? ''
  const releaseId = availableReleases.find((release) => release.id === params.get('release'))?.id ?? ''
  const [query, setQuery] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [viewing, setViewing] = useState<string | null>(null)
  const [sort, setSort] = useState('default')
  const [expanded, setExpanded] = useState(false)
  const isNarrow = useNarrowGrid()
  const previewLimit = (isNarrow ? 2 : 3) * 3

  useEffect(() => {
    setExpanded(false)
  }, [kind])
  const searchInput = useRef<HTMLInputElement>(null)
  const filterButton = useRef<HTMLButtonElement>(null)
  const galleryTrigger = useRef<HTMLButtonElement | null>(null)
  const galleryHeading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    if (viewing || !galleryTrigger.current) return
    const trigger = galleryTrigger.current
    galleryTrigger.current = null
    const target = trigger.isConnected && trigger.getClientRects().length ? trigger : galleryHeading.current
    target?.focus({ preventScroll: true })
  }, [viewing])

  useEffect(() => {
    if (params.has('add')) {
      const next = new URLSearchParams(params)
      next.delete('add')
      setParams(next, { replace: true })
    }
  }, [params, setParams])

  const entries = getMediaByKind(kind)
  const filtered = entries.filter((entry) => {
    const person = members.find((item) => item.id === entry.member)?.name
    const searchable = `${entry.title} ${entry.note} ${person ?? ''}`.toLocaleLowerCase()
    return (!member || entry.member === member) && (!releaseId || entry.releaseId === releaseId) && searchable.includes(query.trim().toLocaleLowerCase())
  })
  if (kind === 'fancam' && sort === 'date') {
    filtered.sort((first, second) => second.date.localeCompare(first.date))
  }
  const canCollapse = kind === 'fancam' && filtered.length > previewLimit
  const visibleEntries = canCollapse && !expanded ? filtered.slice(0, previewLimit) : filtered

  const filterCount = Number(Boolean(member)) + Number(Boolean(releaseId))
  const activeFilter = filterCount > 0 || Boolean(query.trim())
  const viewingExists = filtered.some((entry) => entry.id === viewing)

  useEffect(() => {
    if (viewing && !viewingExists) setViewing(null)
  }, [viewing, viewingExists])

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setQuery('')
    setSort('default')
    const next = new URLSearchParams(params)
    next.delete('member')
    next.delete('release')
    setParams(next, { replace: true })
    searchInput.current?.focus()
  }

  return <section className="interior-page collection-page">
    <div className="section-header collection-header">
      <div><Heading label={content.title} heading="h1" chineseFirst focusRef={kind === 'photo' ? galleryHeading : undefined}>{content.english} <i>{content.accent}</i></Heading><p className="page-description">{content.description}</p></div>
    </div>
    <div className="collection-tools" onKeyDown={(event) => {
      if (event.key === 'Escape' && filtersOpen && filterButton.current?.getClientRects().length) {
        setFiltersOpen(false)
        filterButton.current.focus()
      }
    }}>
      <label className="search-box"><Search aria-hidden="true" size={18} /><input ref={searchInput} type="search" aria-label={`搜索${content.thing}`} placeholder="搜索标题、成员或备注" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <button className="button secondary collection-filter-toggle" ref={filterButton} type="button" aria-expanded={filtersOpen} aria-controls="collection-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
        <SlidersHorizontal size={16} aria-hidden="true" /> 筛选{filterCount > 0 && ` (${filterCount})`}
      </button>
      <div className="collection-filter-fields" id="collection-filters" data-expanded={filtersOpen}>
        <MemberSelect firstOption="全部成员" value={member} onChange={(value) => setFilter('member', value)} />
        <span className="select-wrap"><select aria-label="按回归筛选" value={releaseId} onChange={(event) => setFilter('release', event.target.value)}><option value="">全部回归</option>{availableReleases.map((release) => <option key={release.id} value={release.id}>{release.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span>
        {kind === 'fancam' && <span className="select-wrap"><select aria-label="直拍排序" value={sort} onChange={(event) => setSort(event.target.value)}><option value="default">默认排序</option><option value="date">演出日期</option></select><ChevronDown size={16} aria-hidden="true" /></span>}
        {(activeFilter || sort !== 'default') && <button className="button secondary" type="button" onClick={clearFilters}>清除筛选</button>}
      </div>
      <span className="collection-count">共 {filtered.length} 项</span>
    </div>
    {filtered.length === 0 && <div className="empty-state"><Icon size={32} strokeWidth={1.5} aria-hidden="true" /><h2>{activeFilter ? `没有符合条件的${content.thing}` : `暂无${content.thing}`}</h2>
      {activeFilter && <button type="button" className="button secondary" onClick={clearFilters}><X size={16} aria-hidden="true" /> 清除筛选</button>}
    </div>}
    <div className={`collection-grid ${kind === 'photo' ? 'photo-grid' : ''}`}>
      {visibleEntries.map((entry) => {
        const person = members.find((item) => item.id === entry.member)
        const release = releases.find((item) => item.id === entry.releaseId)
        const sourceHref = webUrl(entry.url)
        return <article className="collection-card" key={entry.id}>
          {kind === 'fancam'
            ? <a className="collection-image" href={sourceHref} target="_blank" rel="noreferrer" aria-label={`打开直拍：${entry.title}`}><CollectionImage entry={entry} /><span className="play-mark"><Play size={20} fill="currentColor" aria-hidden="true" /></span></a>
            : <button className="collection-image" type="button" onClick={(event) => {
              galleryTrigger.current = event.currentTarget
              setViewing(entry.id)
            }} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} size="gallery" /></button>}
          <div className="collection-info">
            <h2>{entry.title}</h2>
            <p className="collection-meta">{person?.name ?? '团体 / 未指定'}{entry.date && <> · <time dateTime={entry.date}>{displayDate(entry.date)}</time></>}</p>
            {entry.note && <p className="collection-note">{entry.note}</p>}
            <div className="panel-links">
              {release && <Link className="collection-era" to={`/timeline/${release.id}`}>{release.title}</Link>}
              {sourceHref && <SourceLink href={sourceHref}>{kind === 'fancam' ? '观看直拍' : '查看出处'}</SourceLink>}
            </div>
          </div>
        </article>
      })}
    </div>
    {canCollapse && (
      <div className="list-toggle-wrap">
        <button type="button" className="button secondary list-toggle-btn" aria-expanded={expanded} onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? <>收起至前三行 <ChevronUp size={16} aria-hidden="true" /></> : <>展开其余 {filtered.length - previewLimit} 项 <ChevronDown size={16} aria-hidden="true" /></>}
        </button>
      </div>
    )}
    {viewing && <PhotoLightbox photos={filtered} selected={viewing} origin={galleryTrigger.current ?? undefined} onSelect={setViewing} onClose={() => setViewing(null)} />}
  </section>
}
