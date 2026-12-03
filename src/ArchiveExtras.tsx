import { lazy, Suspense, useLayoutEffect, useEffect, useRef, useState, type Ref } from 'react'
import { Award, Cake, ChevronDown, ChevronLeft, Clapperboard, Film, Globe, Heart, Images, Pencil, Play, Tv } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getReleaseMedia, type MediaEntry } from './mediaCatalog'
import { displayDate, groupProfile, media, members, milestoneCategories, milestones, officialLinks, officialYouTube, releaseMedia, releaseProductionNotes, releases, releaseStages, releaseVideoLabels, releaseVideos, varietySeries, type ComebackProductionNote, type EraStage, type Milestone, type VarietyEpisode, type VarietySeries } from './data'
import { useRevealOnView } from './motion'
import { ListToggleButton } from './ListToggleButton'
import { ReleaseEditions, ReleaseTracks } from './ReleaseTracks'
import { CollectionImage, Cover, Heading, Photo, PhotoLightbox, ReleaseDate, ReleaseSources, SourceLink } from './ui'

const CalendarSchedule = lazy(() => import('./CalendarSchedule'))

const archiveSections = [
  ['milestones', '大事记'],
  ['birthdays', '生日'],
  ['variety', '团综'],
  ['calendar', '行程'],
  ['channels', '应援与渠道'],
] as const

const directoryTargets = {
  milestones: '.timeline-milestones ol > li',
  birthdays: '.timeline-birthdays ol > li',
  variety: '.variety-grid > .variety-card',
  calendar: '.calendar-results ol > li',
  channels: null,
} as const

const memberNames = new Map(members.map((member) => [member.id, member.name]))

function eraFancamLabels(entries: MediaEntry[]) {
  const titleCounts = new Map<string, number>()
  const datedCounts = new Map<string, number>()
  for (const entry of entries) {
    const titleKey = `${entry.member}\0${entry.title}`
    titleCounts.set(titleKey, (titleCounts.get(titleKey) ?? 0) + 1)
    const datedKey = `${titleKey}\0${entry.date}`
    datedCounts.set(datedKey, (datedCounts.get(datedKey) ?? 0) + 1)
  }

  const datedSeen = new Map<string, number>()
  return entries.map((entry) => {
    const memberName = entry.member ? memberNames.get(entry.member) : undefined
    const base = memberName ? `${memberName} · ${entry.title}` : entry.title
    const titleKey = `${entry.member}\0${entry.title}`
    if ((titleCounts.get(titleKey) ?? 0) <= 1) return base

    const withDate = entry.date ? `${base} · ${displayDate(entry.date)}` : base
    const datedKey = `${titleKey}\0${entry.date}`
    if ((datedCounts.get(datedKey) ?? 0) <= 1) return withDate

    const index = (datedSeen.get(datedKey) ?? 0) + 1
    datedSeen.set(datedKey, index)
    return `${withDate} #${index}`
  })
}

function EraFancamList({ entries }: { entries: MediaEntry[] }) {
  const area = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [limit, setLimit] = useState(Math.min(5, entries.length))
  const labels = eraFancamLabels(entries)

  useLayoutEffect(() => {
    const box = area.current
    const links = list.current
    if (!box || !links) return
    if (expanded) {
      box.style.minHeight = ''
      return
    }
    const measure = () => {
      const rows = Array.from(links.children)
      const top = links.getBoundingClientRect().top
      const ends = rows.map(row => row.getBoundingClientRect().bottom - top)
      const toggle = box.querySelector('button')
      const footer = toggle ? toggle.getBoundingClientRect().height + parseFloat(getComputedStyle(box).rowGap) : 0
      // Preserve the previous collapsed height when the cards stack on mobile.
      box.style.minHeight = ((ends[Math.min(5, ends.length) - 1] ?? 0) + footer) + 'px'
      const height = box.getBoundingClientRect().height
      setLimit(ends.every(end => end <= height + 0.01) ? ends.length : ends.filter(end => end <= height - footer + 0.01).length)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    observer.observe(links)
    return () => observer.disconnect()
  }, [entries, expanded])

  return <div ref={area} className="era-fancam-area" data-expanded={expanded}>
    <div ref={list} className="era-fancam-links">
      {entries.map((entry, index) => {
        const visible = expanded || index < limit
        return <div key={entry.id} data-visible={visible} style={{ visibility: visible ? 'visible' : 'hidden' }}><SourceLink href={entry.url}>{labels[index]}</SourceLink></div>
      })}
    </div>
    {entries.length > 5 && <div className="era-fancam-footer" style={{ visibility: expanded || limit < entries.length ? 'visible' : 'hidden' }}>
      <ListToggleButton expanded={expanded} remaining={entries.length - limit} unit="条直拍" onToggle={() => setExpanded(!expanded)} />
    </div>}
  </div>
}

const originalFancamReleases: Record<string, string> = {
  'focus-remixes': 'focus',
  'chase-remixes': 'chase',
  'rude-remixes': 'rude',
}

export function EraPage() {
  const { releaseId } = useParams()
  const release = releases.find((item) => item.id === releaseId)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    setSelected(null)
  }, [releaseId])

  if (!release) return <section className="interior-page missing-page"><h1>发行专题未找到</h1><Link className="button primary" to="/timeline">返回时间线</Link></section>
  const related = getReleaseMedia(release.id)
  const photos = related.filter((entry) => entry.kind === 'photo')
  const fancams = related.filter((entry) => entry.kind === 'fancam')
  const originalReleaseId = originalFancamReleases[release.id]
  const originalRelease = originalReleaseId ? releases.find((item) => item.id === originalReleaseId) : undefined
  const originalHasFancams = Boolean(originalRelease && getReleaseMedia(originalRelease.id).some((entry) => entry.kind === 'fancam'))
  const video = releaseVideos[release.id]
  const videoLabel = releaseVideoLabels[release.id] ?? '官方 MV'
  const mediaList = releaseMedia[release.id] ?? []
  const stages = releaseStages[release.id] ?? []
  const notes = releaseProductionNotes[release.id]
  const selectedMedia = mediaList.filter((item) => item.watchReason || !stages.some(({ videoId }) => videoId === item.id))
  const banner = release.id === 'rude' ? 'rude-group' : release.id === 'iconic' ? 'group' : undefined
  return <section className="interior-page era-page">
    <Link className="text-link back-link" to="/timeline"><ChevronLeft size={16} aria-hidden="true" /> 发行时间线</Link>
    <div className="era-hero" key={release.id}>
      <div className="era-intro">
        <Heading label={release.type} heading="h1">{release.title}</Heading>
        <p className="era-date"><ReleaseDate release={release} /></p>
        <p className="page-description">{release.description}</p>
        {video && <a className="button primary" href={`https://www.youtube.com/watch?v=${video}`} target="_blank" rel="noreferrer"><Play size={18} aria-hidden="true" /> {videoLabel}</a>}
        {!video && <p className="muted">官方视频链接待补充。</p>}
      </div>
      <div className={`era-image ${banner ? 'era-banner' : ''}`}>{banner ? <Photo src={media(banner)} alt={`${release.title} 团体宣传照`} eager canRetry /> : <Cover title={release.title} image={release.image} eager canRetry />}</div>
    </div>
    {release.id !== 'chase' && stages.length > 0 && <StageChronicle stages={stages} />}
    <div className="era-body">
      <section className="backup-panel era-tracks" data-era={release.id}>
        <div className="era-cover"><Cover title={release.title} image={release.image} thumbnail canRetry /></div>
        <div>
          <h2>曲目</h2>
          <ReleaseTracks key={release.id} tracks={release.tracks} trackDetails={release.trackDetails} />
          <ReleaseEditions release={release} />
          <ReleaseSources release={release} />
        </div>
      </section>
      <div className="era-collections">
        <section className="backup-panel era-fancams">
          <div className="collection-panel-head">
            <h2><Film size={18} aria-hidden="true" /> 相关直拍</h2>
            {fancams.length > 0 && <div className="panel-links"><Link className="text-link" to={`/fancams?release=${release.id}`}>查看直拍</Link></div>}
          </div>
          {fancams.length > 0 ? (
            <EraFancamList key={release.id} entries={fancams} />
          ) : originalRelease && originalHasFancams ? (
            <div className="era-empty-action">
              <p>本站暂未收录《{release.title}》的专属直拍。想看原曲舞台，可以前往《{originalRelease.title}》时期。</p>
              <Link className="button secondary" to={`/fancams?release=${originalRelease.id}`}>看《{originalRelease.title}》时期直拍</Link>
            </div>
          ) : (
            <div className="era-empty-action">
              <p>本站暂未收录《{release.title}》的专属直拍。</p>
              <Link className="button secondary" to="/fancams">浏览全部直拍</Link>
            </div>
          )}
        </section>
        <section className="backup-panel"><div className="collection-panel-head"><h2><Images size={18} aria-hidden="true" /> 相关照片</h2><div className="panel-links"><Link className="text-link" to={`/gallery?release=${release.id}`}>查看照片墙</Link></div></div>
          {photos.length > 0 ? <div className="era-thumbnails">{photos.map((entry) => <button className="collection-image" key={entry.id} onClick={() => setSelected(entry.id)} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} /></button>)}</div>
            : <p>暂未收录关联照片。</p>}
        </section>
      </div>
    </div>
    {selectedMedia.length > 0 && <section className="backup-panel era-media-panel">
      <div className="collection-panel-head"><h2><Clapperboard size={18} aria-hidden="true" /> 影音选录</h2><span className="muted">{selectedMedia.length} 支视频</span></div>
      <div className="era-media-grid">
        {selectedMedia.map((item) => <a className="era-media-item" key={item.id} href={`https://www.youtube.com/watch?v=${item.id}`} target="_blank" rel="noreferrer">
          <span className="era-media-tag">
            <Clapperboard size={13} aria-hidden="true" />
            {item.category}
          </span>
          <strong>{item.title}</strong>
        </a>)}
      </div>
    </section>}
    {notes && <ProductionNotes key={release.id} notes={notes} />}
    {selected && <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
  </section>
}

function StageChronicle({ stages }: { stages: EraStage[] }) {
  const dateOf = (stage: EraStage) => stage.broadcast ? stage.broadcast.date : stage.uploadDate
  const ordered = [...stages].sort((first, second) => dateOf(first).localeCompare(dateOf(second)))
  const groups = [
    { id: 'broadcast', stages: ordered.filter(({ broadcast }) => broadcast) },
    { id: 'upload', title: '仅确认上传日', stages: ordered.filter(({ broadcast }) => !broadcast) },
  ]

  return <section className="backup-panel stage-chronicle" aria-labelledby="stage-chronicle-heading">
    <h2 id="stage-chronicle-heading">舞台编年</h2>
    <p>日期按韩国时间记录。</p>
    {groups.map((group) => group.stages.length > 0 && <div className="stage-chronicle-group" key={group.id}>
      {group.title && <h3>{group.title}</h3>}
      <ol className="stage-list">
        {group.stages.map(({ program, videoId, broadcast, uploadDate, highlight }) => {
          const videoUrl = `https://www.youtube.com/watch?v=${videoId}`
          const time = `${Math.floor(highlight.seconds / 60)}:${String(highlight.seconds % 60).padStart(2, '0')}`
          return <li key={videoId}>
            <strong>{program}</strong>
            <p className="stage-dates">
              {broadcast && <span>播出日 <time dateTime={broadcast.date}>{displayDate(broadcast.date)}</time></span>}
              {uploadDate && <span>上传日 <time dateTime={uploadDate}>{displayDate(uploadDate)}</time></span>}
            </p>
            <p><SourceLink href={`${videoUrl}&t=${highlight.seconds}s`}>{time} 看点</SourceLink>{' '}{highlight.description}</p>
            <div className="panel-links">
              <SourceLink href={videoUrl}>{broadcast && !broadcast.source ? '官方正片（标题含播出日）' : '官方正片'}</SourceLink>
              {broadcast?.source && <SourceLink href={broadcast.source.url}>{broadcast.source.label}</SourceLink>}
            </div>
          </li>
        })}
      </ol>
    </div>)}
  </section>
}

function ProductionNotes({ notes }: { notes: ComebackProductionNote }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="backup-panel production-notes" aria-labelledby="production-notes-heading">
      <h2 id="production-notes-heading">{notes.title}</h2>
      <p>好奇《FOCUS》是怎么做出来的？翻翻手记吧。</p>
      <button type="button" className="button secondary" aria-expanded={expanded} aria-controls="production-notes-content" onClick={() => setExpanded(!expanded)}>
        <Pencil size={16} aria-hidden="true" /> {expanded ? '收起手记' : '翻开手记'}
      </button>
      <div id="production-notes-content" hidden={!expanded}>
        <p>{notes.lead}</p>
        <div className="production-sections">
          {notes.sections.map((section) => (
            <article className="production-section" key={section.id}>
              <div className="production-section-head">
                <h3>{section.title}</h3>
                <span className="timeline-type">{section.subtitle}</span>
              </div>
              <ul className="production-point-list">
                {section.points.map((point, index) => (
                  <li className="production-point" key={`${section.id}-${point.kind}-${index}`}>
                    <div className="production-point-meta">
                      <span className="production-point-kind">{point.kind}</span>
                      {point.speaker && <span className="production-point-speaker">{point.speaker}</span>}
                    </div>
                    <p>{point.text}</p>
                    <div className="panel-links">
                      {point.sources.map((source) => (
                        <SourceLink key={source.url} href={source.url}>{source.label}</SourceLink>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ArchivePage() {
  const { search, hash } = useLocation()
  const requested = new URLSearchParams(search).get('section')
  const section = archiveSections.find(([id]) => id === requested)?.[0] ?? (hash === '#calendar' ? 'calendar' : 'milestones')
  const layoutRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const layout = layoutRef.current
    const content = contentRef.current
    if (!layout || !content) return
    const selector = directoryTargets[section]
    if (!selector) {
      layout.style.removeProperty('--directory-offset')
      return
    }
    const updateOffset = () => {
      const firstCard = content.querySelector(selector) ?? (section === 'calendar' ? content.querySelector('.calendar-count') : null)
      const offset = firstCard ? Math.max(0, firstCard.getBoundingClientRect().top - content.getBoundingClientRect().top) : 0
      layout.style.setProperty('--directory-offset', `${offset}px`)
    }
    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(content)
    // Calendar results can be replaced without changing the total height.
    const calendarObserver = section === 'calendar' ? new MutationObserver(updateOffset) : undefined
    calendarObserver?.observe(content, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      calendarObserver?.disconnect()
    }
  }, [section])

  return <section className="interior-page directory-page archive-page">
    <Heading label="组合资料" heading="h1">S2U <i>Archive</i></Heading>
    <div className="section-layout" ref={layoutRef}>
      <nav className="section-directory archive-nav" aria-label="资料分区">
        {archiveSections.map(([id, label]) => <Link key={id} className="button secondary" to={`/archive?section=${id}`} aria-current={section === id ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <div className="section-content" ref={contentRef}>
        {section === 'milestones' && <ArchiveMilestones />}
        {section === 'birthdays' && <ArchiveBirthdays />}
        {section === 'variety' && <ArchiveVariety />}
        {section === 'calendar' && <section className="archive-block" id="calendar" tabIndex={-1}>
          <Suspense fallback={<p role="status">正在载入组合行程…</p>}>
            <CalendarSchedule />
          </Suspense>
        </section>}
        {section === 'channels' && <ArchiveChannels />}
      </div>
    </div>
  </section>
}

function ArchiveChannels() {
  return <>
    <section className="archive-block s2u-card" aria-label="官方应援设定">
      <div className="s2u-card-head">
        <div>
          <p className="eyebrow"><Heart size={14} aria-hidden="true" /> 官方粉丝设定</p>
          <h2>{groupProfile.fandomName}</h2>
        </div>
        <div className="panel-links">
          <SourceLink href={groupProfile.fandomSource}>Weverse 粉丝名说明</SourceLink>
          <SourceLink href={groupProfile.fanclubSource}>S2U JAPAN 公告</SourceLink>
          <SourceLink href={groupProfile.fanlightGlobalSource}>应援棒全球预售公告</SourceLink>
        </div>
      </div>
      <div className="s2u-facts">
        <div><strong>粉丝名寓意</strong><p>{groupProfile.fandomMeaning}</p></div>
        <div><strong>官方应援棒</strong><p>{groupProfile.fanlight} 迷你应援棒钥匙扣于 8 月 19 日开启全球预售，两款商品于 11 月 5 日在日本 SMTOWN 官方网店同时开售。</p></div>
      </div>
    </section>

    <section className="archive-block">
      <div className="section-header">
        <Heading label="官方渠道" chineseFirst>Official <i>Channels</i></Heading>
      </div>
      <div className="official-matrix">
        {officialLinks.map((item) => <a className="official-chip" key={item.url} href={item.url} target="_blank" rel="noreferrer">
          <Globe size={16} aria-hidden="true" />
          <span><small>{item.tag}</small><strong>{item.label}</strong></span>
        </a>)}
      </div>
    </section>
  </>
}

function ArchiveBirthdays() {
  const orderedMembers = [...members].sort((first, second) =>
    first.birth.slice(5).localeCompare(second.birth.slice(5)),
  )

  return (
    <section className="archive-block">
      <div className="section-header">
        <Heading label="成员生日" chineseFirst>Member <i>Birthdays</i></Heading>
      </div>
      <div className="timeline timeline-birthdays">
        <section className="timeline-year">
          <h2><Cake size={20} aria-hidden="true" /> 按月日排序（共 {orderedMembers.length} 位成员）</h2>
          <ol>
            {orderedMembers.map((member) => (
              <li key={member.id}>
                <span className="timeline-dot" aria-hidden="true" />
                <time dateTime={member.birth}>{Number(member.birth.slice(5, 7))} 月 {Number(member.birth.slice(8))} 日</time>
                <div className="birthday-row">
                  <h3>
                    <Link className="text-link" to={`/members/${member.id}`}>{member.name}</Link>
                    {' '}<span className="muted" lang="ko">{member.korean}</span>
                  </h3>
                  <p className="birthday-date">出生日期：<time dateTime={member.birth}>{displayDate(member.birth)}</time></p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  )
}

function ArchiveMilestones() {
  const [category, setCategory] = useState<'all' | Milestone['category']>('all')
  const timeline = useRef<HTMLDivElement>(null)
  useRevealOnView(timeline, category)
  const shownMilestones = milestones.filter((item) => category === 'all' || item.category === category)
    .sort((first, second) => second.date.localeCompare(first.date))

  return (
    <section className="archive-block">
      <div className="section-header">
        <Heading label="里程碑与荣誉" chineseFirst>Milestones &amp; <i>Awards</i></Heading>
      </div>
      <div className="filter-pills" aria-label="按类别筛选大事记">
        {(['all', ...milestoneCategories] as const).map((option) => <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>{option === 'all' ? '全部' : option}</button>)}
      </div>
      <div className="timeline timeline-milestones" ref={timeline}>
        <section className="timeline-year">
          <h2><Award size={20} aria-hidden="true" /> 组合纪录</h2>
          <ol>{shownMilestones.map((item) => <li key={`${item.date}-${item.title}`} data-reveal-id={`${item.date}-${item.title}`}>
            <span className="timeline-dot" aria-hidden="true" />
            <time dateTime={item.date}>{displayDate(item.date)}{item.dateNote && <small className="milestone-date-note">{item.dateNote}</small>}</time>
            <div>
              <span className="timeline-type">{item.category}</span><h3>{item.title}</h3><p>{item.detail}</p>
              {item.awards && <ul className="milestone-awards">{item.awards.map((award) => <li key={`${award.name}-${award.recipient}`}>
                <strong>{award.name}</strong><span> · {award.recipient}</span>
                {award.date && <> · <time dateTime={award.date}>{displayDate(award.date)}</time></>}
              </li>)}</ul>}
              <div className="panel-links timeline-sources">{item.sources.map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}</div>
            </div>
          </li>)}</ol>
        </section>
      </div>
    </section>
  )
}

const varietyPreviewSize = 4

function ArchiveVariety() {
  return (
    <section className="archive-block">
      <div className="section-header">
        <Heading label="团综与自制节目" chineseFirst>Variety &amp; <i>Series</i></Heading>
        <SourceLink href={`${officialYouTube}/videos`}>官方频道视频</SourceLink>
      </div>
      <div className="backup-grid variety-grid">
        {varietySeries.map((series) => <VarietyCard key={series.id} series={series} />)}
      </div>
      <p className="muted variety-note">发布日期以官方观看页为准。未显示的集号、成员、剧情与时间戳，官方未标注或尚待核实。</p>
    </section>
  )
}

function VarietyCard({ series }: { series: VarietySeries }) {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const firstAdditionalEpisode = useRef<HTMLAnchorElement>(null)
  const focusAfterToggle = useRef<'episode' | 'button' | null>(null)
  const hasEpisodeGuide = series.episodes.some((ep) => Boolean(ep.summary || ep.originalTitle || ep.highlights?.length))
  const remaining = series.episodes.length - varietyPreviewSize
  const episodes = expanded ? series.episodes : series.episodes.slice(0, varietyPreviewSize)
  const listId = `variety-episodes-${series.id}`

  useLayoutEffect(() => {
    if (!focusAfterToggle.current) return
    const target = focusAfterToggle.current === 'episode' ? firstAdditionalEpisode.current : toggle.current
    focusAfterToggle.current = null
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  }, [expanded])

  return <article className={hasEpisodeGuide ? 'backup-panel variety-card variety-card-featured' : 'backup-panel variety-card'}>
    <div className="collection-panel-head">
      <div className="variety-card-head"><span className="timeline-type">{series.subtitle} · {series.episodes.length} 条</span><h2><Tv size={18} aria-hidden="true" /><span>{series.title}</span></h2></div>
      <SourceLink href={`https://www.youtube.com/playlist?list=${series.playlistId}`}>播放列表</SourceLink>
    </div>
    <p>{series.description}</p>
    <VarietyEpisodes id={listId} episodes={episodes} rich={hasEpisodeGuide} firstAdditionalEpisode={firstAdditionalEpisode} />
    {remaining > 0 && <button
      type="button"
      className="button secondary variety-more"
      aria-expanded={expanded}
      aria-controls={listId}
      ref={toggle}
      onClick={(event) => {
        if (expanded) focusAfterToggle.current = 'button'
        else if (event.detail === 0) focusAfterToggle.current = 'episode'
        setExpanded(!expanded)
      }}
    >
      {expanded ? '收起其余节目' : `展开其余 ${remaining} 条`}
      <span className="sr-only">（{series.title}）</span>
      <ChevronDown size={16} aria-hidden="true" />
    </button>}
  </article>
}

function VarietyEpisodes({ id, episodes, rich, firstAdditionalEpisode }: {
  id: string
  episodes: VarietyEpisode[]
  rich: boolean
  firstAdditionalEpisode: Ref<HTMLAnchorElement>
}) {
  return <div id={id} className={rich ? 'variety-episodes variety-episodes-rich' : 'variety-episodes'}>
    {episodes.map((ep, index) => {
      const url = `https://www.youtube.com/watch?v=${ep.videoId}`
      const date = <time dateTime={ep.date}>{displayDate(ep.date)}</time>
      const focusRef = index === varietyPreviewSize ? firstAdditionalEpisode : undefined

      if (!rich) return <a className="variety-episode" key={ep.videoId} href={url} target="_blank" rel="noreferrer" ref={focusRef}>
        <Play size={14} aria-hidden="true" />
        <span>{ep.label}</span>
        {date}
      </a>

      return <div className="variety-episode-rich" key={ep.videoId}>
        <a className="variety-episode-head" href={url} target="_blank" rel="noreferrer" ref={focusRef}>
          <Play size={14} aria-hidden="true" />
          <div className="variety-episode-titles">
            <strong>{ep.label}</strong>
            {ep.originalTitle && <span className="variety-episode-origin" lang="ko">{ep.originalTitle}</span>}
          </div>
          {date}
        </a>
        {ep.summary && <p className="variety-episode-summary">{ep.summary}</p>}
        {ep.highlights && ep.highlights.length > 0 && (
          <div className="variety-highlights" aria-label="精彩片段时间戳">
            {ep.highlights.map((item) => <a
              className="variety-highlight-link"
              key={item.seconds}
              href={`${url}&t=${item.seconds}s`}
              target="_blank"
              rel="noreferrer"
            >{item.label}</a>)}
          </div>
        )}
      </div>
    })}
  </div>
}
