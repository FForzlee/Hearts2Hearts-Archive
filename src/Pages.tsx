import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Archive, CalendarDays, ChevronLeft, ChevronRight, Disc3, Film, Heart, Images, Loader2, Sparkles, Tv, Video } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AlbumDetails } from './AlbumDetails'
import { getMediaByKind, getMemberMedia, webUrl } from './mediaCatalog'
import { displayDate, featuredReleases, groupProfile, groupSource, latestRelease, media, memberActivities, memberPhotoSets, members, officialLinks, positionLines, profileSource, releases, type Member, type MemberPhotoSet, type ReleaseCategory } from './data'
import { useCoordinatedPhotoSet } from './memberPhotos'
import { clearPointerFoil, reflectPointerFoil, useRevealOnView } from './motion'
import { useIntroRevealed } from './ParcelIntro'
import { ListToggleButton } from './ListToggleButton'
import { CollectionImage, Cover, EyesHeart, Heading, MemberCard, MemberPortrait, Photo, PhotoLightbox, ReleaseDate, SourceLink } from './ui'

const heroPhotoSources = [
  { src: '/media/rude-group-640.webp', width: 640 },
  { src: '/media/rude-group-1280.webp', width: 1280 },
]

function MemberPhotoSetSwitch({ value, displayValue, loading, onChange, compact = false }: { value: MemberPhotoSet['id']; displayValue: MemberPhotoSet['id']; loading: boolean; onChange: (next: MemberPhotoSet['id']) => void; compact?: boolean }) {
  const requested = memberPhotoSets.find((item) => item.id === value) ?? memberPhotoSets[0]
  const displayed = memberPhotoSets.find((item) => item.id === displayValue) ?? memberPhotoSets[0]
  return <div className={`photo-set-bar ${compact ? 'is-compact' : ''}`}>
    <div className="filter-pills" role="group" aria-label="切换成员定妆照时期">
      {memberPhotoSets.map((item) => <button key={item.id} type="button" aria-pressed={value === item.id} onClick={() => onChange(item.id)}>{item.label}</button>)}
    </div>
    <p className="photo-set-meta" aria-live="polite">
      {loading
        ? <span className="photo-set-loading"><Loader2 size={14} className="spin" aria-hidden="true" /> 正在加载 {requested.label}…</span>
        : <><span>{displayed.subtitle}</span><SourceLink href={displayed.source}>{displayed.id === 'official' ? '日本官网' : 'kpopping 图库'}</SourceLink></>}
    </p>
  </div>
}

function PositionLinesPanel() {
  return <div className="position-lines-card" aria-label="队内分工">
    {positionLines.map((line) => <div className="position-line-row" key={line.label}>
      <span className="position-line-label">{line.label}</span>
      <div className="position-line-members">
        {line.members.map((memberId) => {
          const member = members.find((person) => person.id === memberId)
          return member && <Link className="position-member-pill" key={memberId} to={`/members/${memberId}`}>{member.name}</Link>
        })}
      </div>
    </div>)}
    <p className="muted position-lines-note">点成员名字，查看个人资料与出处。</p>
  </div>
}

export function Home() {
  const gridRef = useRef<HTMLDivElement>(null)
  const revealed = useIntroRevealed()
  useRevealOnView(gridRef)
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef, ignoreSaved: true })
  const coverRelease = releases.find(({ id }) => id === 'rude')
  return <>
    <section className={revealed ? 'hero hero-entrance' : 'hero'} aria-labelledby="hero-title">
      <div className="hero-orbit orbit-one" aria-hidden="true" />
      <div className="hero-orbit orbit-two" aria-hidden="true" />
      <span className="hero-star star-one" aria-hidden="true">✦</span>
      <span className="hero-star star-two" aria-hidden="true">✧</span>
      <span className="hero-star star-three" aria-hidden="true">✦</span>
      <div className="hero-copy">
        <div className="hero-kicker"><Heart size={13} aria-hidden="true" /> THE FAN ARCHIVE</div>
        <h1 id="hero-title" aria-label="Hearts2Hearts">Hearts<span>2</span>Hearts</h1>
        <p className="hero-korean" lang="ko">하츠투하츠</p>
        <p className="hero-description">Hearts2Hearts 是 SM Entertainment 旗下的八人女子组合，于 2025 年 2 月 24 日携《The Chase》正式出道。她们希望用音乐把彼此的心意与世界各地的听众相连。</p>
        <div className="hero-actions">
          <Link className="button primary" to="/members"><Heart size={16} aria-hidden="true" /> 认识成员</Link>
          <Link className="button secondary" to="/timeline"><CalendarDays size={16} aria-hidden="true" /> 回顾时间线</Link>
        </div>
        <Link className="hero-release" to={`/timeline/${latestRelease.id}`}>
          <span>已收录的最新发行</span>
          <span className="hero-release-detail"><strong>{latestRelease.title}</strong><ReleaseDate release={latestRelease} /><ChevronRight size={15} aria-hidden="true" /></span>
        </Link>
      </div>
      <figure className="hero-frame">
        <span className="photo-tape" aria-hidden="true" />
        <span className="hero-foil" aria-hidden="true" />
        <Photo src={media('rude-group')} sources={heroPhotoSources} sizes="(max-width: 370px) calc(100vw - 82px), (max-width: 680px) min(464px, calc(100vw - 96px)), (max-width: 900px) calc(54vw - 80px), (max-width: 1110px) calc(54vw - 90px), (max-width: 1352px) 44vw, 570px" alt="Hearts2Hearts 八位成员的 RUDE! 时期宣传合照" eager fetchPriority="high" />
        <figcaption><strong>RUDE! 时期</strong>{coverRelease && <span>发行 <ReleaseDate release={coverRelease} /></span>}</figcaption>
      </figure>
      <div className="hero-index" aria-hidden="true"><Sparkles size={15} /> FROM HEART TO HEART</div>
    </section>
    <section className="home-section" id="members">
      <div className="section-header">
        <Heading label="成员档案">Meet the <i>Hearts</i></Heading>
        <Link className="text-link" to="/members">全部成员 <ChevronRight size={15} aria-hidden="true" /></Link>
      </div>
      <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} />
      <div ref={gridRef} className="member-grid">
        {members.map((member, order) => <MemberCard key={member.id} member={member} order={order} photoSet={displaySet} failedSrcs={failedSrcs} swap={swap} />)}
      </div>
      <PositionLinesPanel />
    </section>
    <section className="home-section home-records">
      <div className="section-header">
        <Heading label="音乐档案">On the <i>Record</i></Heading>
        <Link className="text-link" to="/albums">已收录发行 <ChevronRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="featured-grid">{featuredReleases.map((release) =>
        <Link to={`/timeline/${release.id}`} className="featured-card" key={release.id}>
          <span className="featured-cover"><Cover title={release.title} image={release.image} thumbnail /></span>
          <span><small>{release.type}</small><strong>{release.title}</strong><ReleaseDate release={release} /></span>
          <ChevronRight className="featured-chevron" size={18} aria-hidden="true" />
        </Link>,
      )}</div>
    </section>
    <section className="home-section home-s2u">
      <div className="section-header">
        <Heading label="S2U 档案室">Archive &amp; <i>Channels</i></Heading>
        <Link className="text-link" to="/archive">全部资料 <ChevronRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="s2u-card">
        <div className="s2u-card-head">
          <div>
            <strong>官方粉丝名：{groupProfile.fandomName}</strong>
            <p className="muted">{groupProfile.fanlight}</p>
          </div>
          <div className="s2u-actions">
            <Link className="button secondary" to="/archive?section=channels"><Archive size={16} aria-hidden="true" /> 粉丝名与应援棒</Link>
            <Link className="button secondary" to="/archive?section=variety"><Tv size={16} aria-hidden="true" /> 看团综</Link>
            <Link className="button secondary" to="/archive?section=calendar"><CalendarDays size={16} aria-hidden="true" /> 查组合行程</Link>
          </div>
        </div>
        <div className="home-official-links">
          {officialLinks.slice(0, 8).map((item) => <SourceLink key={item.url} href={item.url}>{item.label}</SourceLink>)}
        </div>
        <p className="s2u-stats muted">
          <Link to="/members">{members.length} 位成员</Link> ·{' '}
          <Link to="/albums">{releases.length} 项发行</Link> ·{' '}
          <Link to="/fancams">{getMediaByKind('fancam').length} 条直拍</Link> ·{' '}
          <Link to="/gallery">{getMediaByKind('photo').length} 张照片</Link>
        </p>
      </div>
    </section>
    <div className="explore-grid">
      <Link to="/fancams"><Video aria-hidden="true" /><span><strong>舞台直拍</strong><span>按成员与回归浏览官方舞台直拍</span></span><ChevronRight size={18} aria-hidden="true" /></Link>
      <Link to="/gallery"><Images aria-hidden="true" /><span><strong>照片墙</strong><span>翻看团体照与各时期个人肖像</span></span><ChevronRight size={18} aria-hidden="true" /></Link>
    </div>
    <div className="credit-row"><SourceLink href={groupSource}>团体资料来源</SourceLink><SourceLink href="https://kpopping.com/kpics/hearts2hearts-digital-single-rude-concept-photos">RUDE! 宣传照出处</SourceLink></div>
  </>
}

export function MembersPage() {
  const gridRef = useRef<HTMLDivElement>(null)
  useRevealOnView(gridRef)
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef, ignoreSaved: true })
  return <section className="interior-page">
    <Heading label="成员档案" heading="h1">Meet the <i>Hearts</i></Heading>
    <p className="page-description">点开成员卡片，查看生日、活动年表、照片与舞台直拍，也可一键切换全部成员的回归定妆照。</p>
    <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} />
    <div ref={gridRef} className="member-grid expanded-grid">
      {members.map((member, order) => <MemberCard key={member.id} member={member} order={order} photoSet={displaySet} failedSrcs={failedSrcs} swap={swap} />)}
    </div>
    <PositionLinesPanel />
    <div className="credit-row"><SourceLink href={profileSource}>官方成员资料</SourceLink></div>
  </section>
}

const MEMBER_PREVIEW_LIMIT = 10

export function MemberPage() {
  const { memberId } = useParams()
  const index = members.findIndex((member) => member.id === memberId)
  const member = members[index]
  const portraitRef = useRef<HTMLDivElement>(null)
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'detail', memberId: member?.id ?? 'jiwoo', photoRef: portraitRef })
  const [selected, setSelected] = useState<string | null>(null)
  const [activitiesExpanded, setActivitiesExpanded] = useState(false)
  const [fancamsExpanded, setFancamsExpanded] = useState(false)

  useEffect(() => {
    setSelected(null)
    setActivitiesExpanded(false)
    setFancamsExpanded(false)
  }, [memberId])

  if (!member) return <MissingPage />
  const previous = members[(index + members.length - 1) % members.length]
  const next = members[(index + 1) % members.length]
  const related = getMemberMedia(member.id)
  const fancams = related.filter((entry) => entry.kind === 'fancam')
  const photos = related.filter((entry) => entry.kind === 'photo')
  const activities = memberActivities
    .filter((item) => item.members.includes(member.id))
    .sort((first, second) => second.date.localeCompare(first.date))
  const visibleActivities = activitiesExpanded ? activities : activities.slice(0, MEMBER_PREVIEW_LIMIT)
  const visibleFancams = fancamsExpanded ? fancams : fancams.slice(0, MEMBER_PREVIEW_LIMIT)
  return <section className="interior-page member-profile-page">
    <Link to="/members" className="text-link back-link"><ChevronLeft size={16} aria-hidden="true" /> 全部成员</Link>
    <div className="profile-card" key={member.id}>
      <div className="profile-photo" ref={portraitRef}><MemberPortrait member={member} photoSet={displaySet} failedSrcs={failedSrcs} swap={swap} variant="detail" /></div>
      <div className="profile-info">
        <div className="profile-title"><Heading label={`成员档案 · ${member.number}`} heading="h1">{member.name}</Heading></div>
        <p className="profile-korean"><span lang="ko">{member.korean}</span> · <span lang="ja">{member.japanese}</span></p>
        <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} compact />
        <dl className="profile-facts">
          <div><dt>团体</dt><dd>Hearts2Hearts</dd></div>
          <div>
            <dt>生日</dt>
            <dd>
              <time dateTime={member.birth}>{displayDate(member.birth)}</time>
              <span className="fact-source"><SourceLink href={profileSource}>生日出处 · 日本官网</SourceLink></span>
            </dd>
          </div>
          <div>
            <dt>队内定位</dt>
            <dd className="fact-role-list">
              {member.roleSource && member.id === 'jiwoo' ? (
                <>
                  <span className="fact-role-item">
                    <span>队长</span>
                    <span className="fact-badge">成员自述</span>
                    <span className="fact-source"><SourceLink href={member.roleSource.url}>{member.roleSource.label}</SourceLink></span>
                  </span>
                  <span className="fact-role-item">
                    <span>领舞、副 Rapper、门面</span>
                    <span className="fact-note muted">定位出处待核实</span>
                  </span>
                </>
              ) : (
                <span className="fact-role-item">
                  <span>{member.role}</span>
                  <span className="fact-note muted">定位出处待核实</span>
                </span>
              )}
            </dd>
          </div>
          {member.origin.hometown && (
            <div>
              <dt>出身地</dt>
              <dd>
                <span>{member.origin.hometown}</span>
                <span className="fact-source">{member.origin.sources.map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}</span>
              </dd>
            </div>
          )}
          {member.origin.birthplace && (
            <div>
              <dt>出生地</dt>
              <dd>
                <span>{member.origin.birthplace}</span>
                <span className="fact-source">
                  {(member.origin.grewUpIn && member.origin.sources.length > 1 ? member.origin.sources.slice(0, 1) : member.origin.sources)
                    .map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}
                </span>
              </dd>
            </div>
          )}
          {member.origin.grewUpIn && (
            <div>
              <dt>成长地</dt>
              <dd>
                <span>{member.origin.grewUpIn}</span>
                <span className="fact-source">
                  {(member.origin.sources.length > 1 ? member.origin.sources.slice(1) : member.origin.sources)
                    .map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}
                </span>
              </dd>
            </div>
          )}
        </dl>
        <div className="profile-actions">
          <Link to={`/fancams?member=${member.id}`} className="button primary"><Video size={16} aria-hidden="true" /> 成员直拍</Link>
          <Link to={`/gallery?member=${member.id}`} className="button secondary"><Images size={16} aria-hidden="true" /> 成员照片</Link>
        </div>
      </div>
    </div>
    <section className="backup-panel member-activities" aria-labelledby="member-activities-heading">
      <div className="collection-panel-head">
        <h2 id="member-activities-heading"><CalendarDays size={18} aria-hidden="true" /> 个人与小分队活动年表</h2>
        <span className="muted">{activities.length > 0 ? `${activities.length} 项公开记录` : '待补充'}</span>
      </div>
      {activities.length > 0 ? (
        <>
          <ol className="member-activity-list">
            {visibleActivities.map((item) => {
              const coParticipants = item.members
                .filter((id) => id !== member.id)
                .map((id) => members.find((person) => person.id === id))
                .filter((person): person is Member => Boolean(person))
              return <li className="member-activity-item" key={item.id}>
                <div className="member-activity-date">
                  <time dateTime={item.date}>{displayDate(item.date)}</time>
                  <span className="milestone-date-note">{item.dateNote}</span>
                </div>
                <div className="member-activity-body">
                  <div className="member-activity-tags">
                    <span className="timeline-type">{item.category}</span>
                    <span className="member-activity-role">{item.role}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {coParticipants.length > 0 && (
                    <div className="member-activity-partners">
                      <span className="muted">同场成员：</span>
                      {coParticipants.map((partner) => (
                        <Link className="position-member-pill" key={partner.id} to={`/members/${partner.id}`}>{partner.name}</Link>
                      ))}
                    </div>
                  )}
                  <div className="panel-links timeline-sources">
                    {item.sources.map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}
                  </div>
                </div>
              </li>
            })}
          </ol>
          {activities.length > MEMBER_PREVIEW_LIMIT && (
            <ListToggleButton
              expanded={activitiesExpanded}
              remaining={activities.length - MEMBER_PREVIEW_LIMIT}
              unit="条记录"
              onToggle={() => setActivitiesExpanded((prev) => !prev)}
            />
          )}
        </>
      ) : (
        <p className="muted">该成员的公开活动资料待补充</p>
      )}
    </section>
    <div className="era-collections member-collections">
      <section className="backup-panel"><div className="collection-panel-head"><h2><Film size={18} aria-hidden="true" /> 成员直拍</h2><Link className="text-link" to={`/fancams?member=${member.id}`}>查看全部</Link></div>
        {fancams.length > 0 ? (
          <>
            <div className="member-fancam-list">
              {visibleFancams.map((entry) => {
                const era = releases.find((item) => item.id === entry.releaseId)?.title
                return <div className="member-fancam-row" key={entry.id}>
                  <SourceLink href={webUrl(entry.url)}>{entry.title}</SourceLink>
                  {(era || entry.date) && <span className="muted">{[era, entry.date ? displayDate(entry.date) : ''].filter(Boolean).join(' · ')}</span>}
                </div>
              })}
            </div>
            {fancams.length > MEMBER_PREVIEW_LIMIT && (
              <ListToggleButton
                expanded={fancamsExpanded}
                remaining={fancams.length - MEMBER_PREVIEW_LIMIT}
                unit="条直拍"
                onToggle={() => setFancamsExpanded((prev) => !prev)}
              />
            )}
          </>
        ) : <p>暂未收录关联直拍。</p>}
      </section>
      <section className="backup-panel"><div className="collection-panel-head"><h2><Images size={18} aria-hidden="true" /> 成员照片</h2><Link className="text-link" to={`/gallery?member=${member.id}`}>查看全部</Link></div>
        {photos.length > 0 ? <div className="era-thumbnails">{photos.map((entry) => <button className="collection-image" key={entry.id} onClick={() => setSelected(entry.id)} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} /></button>)}</div>
          : <p>暂未收录关联照片。</p>}
      </section>
    </div>
    {selected && <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
    <nav className="profile-neighbors" aria-label="切换成员">
      <Link className="button secondary" to={`/members/${previous.id}`}><ChevronLeft size={18} aria-hidden="true" />{previous.name}</Link>
      <Link className="button secondary" to={`/members/${next.id}`}>{next.name}<ChevronRight size={18} aria-hidden="true" /></Link>
    </nav>
  </section>
}

type AlbumCategory = 'all' | ReleaseCategory

const albumCategories = [
  ['all', '全部'],
  ['comeback', '正式回归'],
  ['other', '其他发行'],
] as const

export function AlbumsPage({ selected, year, category, listScroll, onYearChange, onCategoryChange, onOpen, onClose }: {
  selected?: string; year: string; category: AlbumCategory; listScroll?: number
  onYearChange: (year: string) => void; onCategoryChange: (category: AlbumCategory) => void
  onOpen: (id: string) => void; onClose: () => void
}) {
  const grid = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const previous = useRef<{ id: string; scroll?: number } | undefined>(undefined)
  const revealed = useIntroRevealed()
  const release = releases.find((entry) => entry.id === selected)
  const shown = releases.filter((entry) =>
    (year === 'all' || entry.date.startsWith(year)) && (category === 'all' || entry.category === category),
  ).reverse()

  useRevealOnView(grid, `${year}:${category}`)

  useEffect(() => {
    if (selected) {
      previous.current = { id: selected, scroll: listScroll }
    } else if (previous.current) {
      const { id, scroll } = previous.current
      previous.current = undefined
      const card = scroll === undefined ? null : grid.current?.querySelector<HTMLButtonElement>(`[data-release="${CSS.escape(id)}"]`)
      const target = card ?? heading.current
      target?.focus({ preventScroll: true })
      if (scroll !== undefined) window.scrollTo(0, scroll)
    }
  }, [selected, listScroll])

  return <section className="interior-page">
    <Heading label="专辑与单曲" heading="h1" focusRef={heading}>Discography</Heading>
    <p className="page-description">点开封面，查看曲目、创作署名和发行版本。想按年份回顾作品，可以浏览<Link className="text-link" to="/timeline">发行时间线</Link>。</p>
    <div className="filter-pills album-category-filter" role="radiogroup" aria-label="按发行类型筛选">
      {albumCategories.map(([value, label]) => <label key={value}>
        <input type="radio" name="album-category" value={value} checked={category === value} onChange={() => onCategoryChange(value)} />
        <span>{label}</span>
      </label>)}
    </div>
    <YearFilter year={year} setYear={onYearChange} />
    <div className="album-grid" ref={grid}>
      {shown.map((entry) => <button
        className="album-card"
        key={entry.id}
        data-release={entry.id}
        data-reveal-id={entry.id}
        type="button"
        onClick={() => onOpen(entry.id)}
        onPointerMove={(event) => {
          const visual = event.currentTarget.querySelector<HTMLElement>('.album-cover-visual')
          if (visual) reflectPointerFoil(event, visual, event.currentTarget, { maxX: 7, maxY: 9 })
        }}
        onPointerLeave={(event) => {
          clearPointerFoil(event.currentTarget.querySelector<HTMLElement>('.album-cover-visual'))
        }}
      >
        <span className="album-cover">
          <span className="album-cover-visual">
            <Cover title={entry.title} image={entry.image} thumbnail />
            <span className="album-cover-foil" aria-hidden="true" />
          </span>
        </span>
        <span className="album-label">
          <strong>{entry.title}</strong>
          <span className="album-meta"><span>{entry.type}</span><ReleaseDate release={entry} /></span>
        </span>
      </button>)}
    </div>
    {release && revealed && <AlbumDetails key={release.id} release={release} grid={grid} fromList={listScroll !== undefined} onClose={onClose} />}
  </section>
}

function YearFilter({ year, setYear }: { year: string; setYear: (year: string) => void }) {
  const years = [...new Set(releases.map((entry) => entry.date.slice(0, 4)))].reverse()
  return <div className="section-directory filter-pills" role="group" aria-label="按年份筛选">
    {['all', ...years].map((option) => <button key={option} type="button" aria-pressed={year === option} onClick={() => setYear(option)}>{option === 'all' ? '全部年份' : option}</button>)}
  </div>
}

export function TimelinePage() {
  const [year, setYear] = useState('all')
  const layoutRef = useRef<HTMLDivElement>(null)
  const timeline = useRef<HTMLDivElement>(null)
  useRevealOnView(timeline, year)
  useLayoutEffect(() => {
    const layout = layoutRef.current
    const content = timeline.current
    if (!layout || !content) return
    const updateOffset = () => {
      const firstCard = content.querySelector<HTMLElement>('.timeline-year ol > li')
      const offset = firstCard ? Math.max(0, firstCard.getBoundingClientRect().top - content.getBoundingClientRect().top) : 0
      layout.style.setProperty('--directory-offset', `${offset}px`)
    }
    updateOffset()
    const observer = new ResizeObserver(updateOffset)
    observer.observe(content)
    return () => observer.disconnect()
  }, [year])
  const years = [...new Set(releases.map((entry) => entry.date.slice(0, 4)))].filter((entry) => year === 'all' || entry === year).reverse()
  return <section className="interior-page directory-page">
    <Heading label="发行时间线" heading="h1">Through the <i>Eras</i></Heading>
    <p className="page-description">从《The Chase》出道开始，按年份回顾出道、回归、合作曲与混音发行。</p>
    <div className="section-layout" ref={layoutRef}>
      <YearFilter year={year} setYear={setYear} />
      <div className="section-content timeline" ref={timeline}>{years.map((value) => <section className="timeline-year" key={value}>
        <h2>{value}</h2>
        <ol>{releases.filter((entry) => entry.date.startsWith(value)).reverse().map((entry) => <li key={entry.id} data-reveal-id={entry.id}>
          <span className="timeline-dot" aria-hidden="true" />
          <ReleaseDate release={entry} />
          <div><span className="timeline-type">{entry.type}</span><h3>{entry.title}</h3><p>{entry.description}</p></div>
          <Link className="text-link" to={`/timeline/${entry.id}`}>发行专题 <Disc3 size={16} aria-hidden="true" /></Link>
        </li>)}</ol>
      </section>)}</div>
    </div>
  </section>
}

export function MissingPage() {
  return <section className="interior-page missing-page">
    <EyesHeart />
    <h1>页面未找到</h1>
    <Link className="button primary" to="/">返回首页</Link>
  </section>
}

