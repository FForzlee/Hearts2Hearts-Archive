import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Film, ImageIcon, Play, Search, SlidersHorizontal, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { displayDate, members, releases } from './data'
import { getMediaByKind, isGroupMedia, webUrl, type MediaKind } from './mediaCatalog'
import { CollectionImage, Heading, PhotoLightbox, SourceLink } from './ui'

const settings = {
  fancam: { title: '舞台直拍', english: 'Stage', accent: 'Archive', thing: '直拍', description: '按成员与回归时期浏览精选舞台直拍与官方视频出处。', icon: Film },
  photo: { title: '照片墙', english: 'Photo', accent: 'Wall', thing: '照片', description: '按成员与回归时期浏览团体宣传照、概念照与个人肖像。', icon: ImageIcon },
}

const remixReleaseIds = new Set(['focus-remixes', 'chase-remixes', 'rude-remixes'])

function useGridColumns(kind: MediaKind) {
  const getColumns = () => {
    if (typeof window === 'undefined') return kind === 'photo' ? 4 : 3
    if (window.matchMedia('(max-width: 680px)').matches) return 2
    if (kind === 'photo' && window.matchMedia('(max-width: 900px)').matches) return 3
    return kind === 'photo' ? 4 : 3
  }
  const [columns, setColumns] = useState(getColumns)
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 680px)')
    const medium = window.matchMedia('(max-width: 900px)')
    const onChange = () => setColumns(getColumns())
    onChange()
    narrow.addEventListener('change', onChange)
    medium.addEventListener('change', onChange)
    return () => {
      narrow.removeEventListener('change', onChange)
      medium.removeEventListener('change', onChange)
    }
  }, [kind])
  return columns
}

const releaseDateById = new Map(releases.map((release) => [release.id, release.date]))

function compareDatesDesc(firstDate: string, secondDate: string) {
  if (!firstDate && !secondDate) return 0
  if (!firstDate) return 1
  if (!secondDate) return -1
  return secondDate.localeCompare(firstDate)
}

function MemberSelect({ value, onChange, firstOption }: { value: string; onChange: (value: string) => void; firstOption: string }) {
  return <span className="select-wrap">
    <select aria-label="成员" value={value} onChange={(event) => onChange(event.target.value)}>
      <option value="">{firstOption}</option>
      <option value="group">只看团体</option>
      {members.map((member) => <option key={member.id} value={member.id}>{member.name}</option>)}
    </select>
    <ChevronDown aria-hidden="true" size={16} />
  </span>
}

export function CollectionPage({ kind }: { kind: MediaKind }) {
  const content = settings[kind]
  const unit = kind === 'photo' ? '张' : '条'
  const Icon = content.icon
  const availableReleases = kind === 'fancam' ? releases.filter((release) => !remixReleaseIds.has(release.id)) : releases
  const [params, setParams] = useSearchParams()
  const requestedMember = params.get('member')
  const member = requestedMember === 'group' ? 'group' : (members.find((person) => person.id === requestedMember)?.id ?? '')
  const releaseId = availableReleases.find((release) => release.id === params.get('release'))?.id ?? ''
  const [query, setQuery] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [viewing, setViewing] = useState<string | null>(null)
  const [sort, setSort] = useState<'date-desc' | 'date-asc'>('date-desc')
  const [expanded, setExpanded] = useState(false)
  const columns = useGridColumns(kind)
  const previewLimit = columns * 3

  useEffect(() => {
    setSort('date-desc')
  }, [kind])

  useEffect(() => {
    setExpanded(false)
  }, [kind, member, releaseId, query])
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
  const trimmedQuery = query.trim()
  const filtered = entries.filter((entry) => {
    const person = members.find((item) => item.id === entry.member)?.name
    const scopeLabel = isGroupMedia(entry) ? '团体' : '成员待确认'
    const searchable = `${entry.title} ${entry.note} ${person ?? scopeLabel}`.toLocaleLowerCase()
    const matchesMember = member === 'group' ? isGroupMedia(entry) : (!member || entry.member === member)
    return matchesMember && (!releaseId || entry.releaseId === releaseId) && searchable.includes(trimmedQuery.toLocaleLowerCase())
  })
  if (kind === 'photo') {
    filtered.sort((first, second) => {
      const firstDate = first.date || (first.releaseId ? releaseDateById.get(first.releaseId) ?? '' : '')
      const secondDate = second.date || (second.releaseId ? releaseDateById.get(second.releaseId) ?? '' : '')
      return compareDatesDesc(firstDate, secondDate)
    })
  } else if (kind === 'fancam') {
    filtered.sort((first, second) => {
      if (!first.date && !second.date) return 0
      if (!first.date) return 1
      if (!second.date) return -1
      return sort === 'date-desc' ? second.date.localeCompare(first.date) : first.date.localeCompare(second.date)
    })
  }
  const canCollapse = (kind === 'fancam' || kind === 'photo') && filtered.length > previewLimit
  const visibleEntries = canCollapse && !expanded ? filtered.slice(0, previewLimit) : filtered

  const filterCount = Number(Boolean(member)) + Number(Boolean(releaseId))
  const activeFilter = filterCount > 0 || Boolean(trimmedQuery)
  const memberLabel = member === 'group' ? '只看团体' : members.find((person) => person.id === member)?.name
  const releaseLabel = availableReleases.find((release) => release.id === releaseId)?.title
  const selectedFilterLabels = [memberLabel, releaseLabel].filter(Boolean) as string[]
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

  function applyFilterPreset(values: Record<string, string>) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  function clearFilters() {
    setQuery('')
    setSort('date-desc')
    const next = new URLSearchParams(params)
    next.delete('member')
    next.delete('release')
    setParams(next, { replace: true })
    searchInput.current?.focus()
  }

  const emptyMessage = (() => {
    if (member && releaseId && trimmedQuery) {
      return `在当前时期与「${trimmedQuery}」关键词下，暂未找到符合条件的${content.thing}`
    }
    if (member && releaseId) {
      return `这个时期暂未收录${member === 'group' ? '团体' : '该成员'}的${content.thing}`
    }
    if (trimmedQuery) {
      return `没有找到包含「${trimmedQuery}」的${content.thing}`
    }
    return activeFilter ? `没有符合条件的${content.thing}` : `暂无${content.thing}`
  })()

  return <section className="interior-page collection-page">
    <div className="section-header collection-header">
      <div><Heading label={content.title} heading="h1" chineseFirst focusRef={kind === 'photo' ? galleryHeading : undefined}>{content.english} <i>{content.accent}</i></Heading><p className="page-description">{content.description}</p></div>
    </div>
    {kind === 'photo' && (
      <div className="collection-example-row">
        <button
          type="button"
          className="text-link collection-example"
          onClick={() => {
            setQuery('')
            applyFilterPreset({ member: 'jiwoo', release: 'focus' })
          }}
        >
          试试 JIWOO × FOCUS，查看这组概念照
        </button>
      </div>
    )}
    <div className="collection-tools" onKeyDown={(event) => {
      if (event.key === 'Escape' && filtersOpen && filterButton.current?.getClientRects().length) {
        setFiltersOpen(false)
        filterButton.current.focus()
      }
    }}>
      <label className="search-box"><Search aria-hidden="true" size={18} /><input ref={searchInput} type="search" aria-label={`搜索${content.thing}`} placeholder="搜索标题、成员或备注" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <button className="button secondary collection-filter-toggle" ref={filterButton} type="button" aria-expanded={filtersOpen} aria-controls="collection-filters" onClick={() => setFiltersOpen(!filtersOpen)}>
        <SlidersHorizontal size={16} aria-hidden="true" />
        <span>{selectedFilterLabels.length > 0 ? `筛选 · ${selectedFilterLabels.join(' · ')}` : '筛选'}</span>
      </button>
      <div className="collection-filter-fields" id="collection-filters" data-expanded={filtersOpen}>
        <MemberSelect firstOption="全部成员" value={member} onChange={(value) => setFilter('member', value)} />
        <span className="select-wrap"><select aria-label="按回归筛选" value={releaseId} onChange={(event) => setFilter('release', event.target.value)}><option value="">全部回归</option>{availableReleases.map((release) => <option key={release.id} value={release.id}>{release.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span>
        {kind === 'fancam' && <span className="select-wrap"><select aria-label="直拍排序" value={sort} onChange={(event) => setSort(event.target.value as 'date-desc' | 'date-asc')}><option value="date-desc">演出时间由新到旧</option><option value="date-asc">演出时间由旧到新</option></select><ChevronDown size={16} aria-hidden="true" /></span>}
        {(activeFilter || (kind === 'fancam' && sort !== 'date-desc')) && <button className="button secondary" type="button" onClick={clearFilters}>清除全部筛选</button>}
      </div>
      <span className="collection-count" role="status">
        {filtered.length > 0 ? `找到 ${filtered.length} ${unit}${content.thing}，已显示 ${visibleEntries.length} ${unit}` : `找到 0 ${unit}${content.thing}`}
      </span>
    </div>
    {filtered.length === 0 && <div className="empty-state"><Icon size={32} strokeWidth={1.5} aria-hidden="true" /><h2>{emptyMessage}</h2>
      {activeFilter && <div className="empty-state-actions">
        {member && releaseId && <button type="button" className="button primary" onClick={() => setFilter('release', '')}>移除时期筛选</button>}
        <button type="button" className="button secondary" onClick={clearFilters}><X size={16} aria-hidden="true" /> 清除全部筛选</button>
      </div>}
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
            <p className="collection-meta">{person?.name ?? (isGroupMedia(entry) ? '团体' : '成员待确认')}{entry.date && <> · <time dateTime={entry.date}>{displayDate(entry.date)}</time></>}</p>
            {entry.note && <p className="collection-note">{entry.note}</p>}
            <div className="panel-links">
              {release && <Link className="collection-era" to={`/timeline/${release.id}`}>{release.title}</Link>}
              {kind !== 'fancam' && sourceHref && <SourceLink href={sourceHref}>查看出处</SourceLink>}
            </div>
          </div>
        </article>
      })}
    </div>
    {canCollapse && (
      <div className="list-toggle-wrap">
        <button type="button" className="button secondary list-toggle-btn" aria-expanded={expanded} onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? <>收起至前三行 <ChevronUp size={16} aria-hidden="true" /></> : <>展开其余 {filtered.length - previewLimit} {unit}{content.thing} <ChevronDown size={16} aria-hidden="true" /></>}
        </button>
      </div>
    )}
    {viewing && <PhotoLightbox photos={filtered} selected={viewing} origin={galleryTrigger.current ?? undefined} onSelect={setViewing} onClose={() => setViewing(null)} />}
  </section>
}
