import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Disc3, Film, Heart, Images, Loader2, Sparkles, Video } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { AlbumDetails } from './AlbumDetails'
import { readMemberEntries, webUrl, type Entry } from './collection'
import { debutDate, displayDate, featuredReleases, groupProfile, groupSource, latestRelease, media, memberActivities, memberPhotoSets, memberStagePicks, members, officialLinks, positionLines, profileSource, releases, type Member, type MemberPhotoSet } from './data'
import { useCoordinatedPhotoSet } from './memberPhotos'
import { useRevealOnView } from './motion'
import { CollectionImage, Cover, EyesHeart, Heading, MemberCard, MemberPortrait, Photo, PhotoLightbox, ReleaseDate, SourceLink } from './ui'
import { RewatchSection } from './ArchiveExtras'

const heroPhotoSources = [
  { src: '/media/rude-group-640.webp', width: 640 },
  { src: '/media/rude-group-1280.webp', width: 1280 },
]
let homeCoverSeen = false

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
  </div>
}

export function Home() {
  const gridRef = useRef<HTMLDivElement>(null)
  useRevealOnView(gridRef)
  const [animateCover] = useState(() => !homeCoverSeen)
  useLayoutEffect(() => { homeCoverSeen = true }, [])
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef })
  const coverRelease = releases.find(({ id }) => id === 'rude')
  return <>
    <section className={`hero${animateCover ? ' hero-entrance' : ''}`} aria-labelledby="hero-title">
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
          <span>最近发行</span>
          <strong>{latestRelease.title}</strong>
          <ReleaseDate release={latestRelease} />
          <ChevronRight size={15} aria-hidden="true" />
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
    <RewatchSection />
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
          <Link className="button secondary" to="/archive?section=variety"><Video size={16} aria-hidden="true" /> 查看团综</Link>
        </div>
        <div className="home-official-links">
          {officialLinks.slice(0, 8).map((item) => <SourceLink key={item.url} href={item.url}>{item.label}</SourceLink>)}
        </div>
      </div>
    </section>
    <div className="explore-grid">
      <Link to="/fancams"><Video aria-hidden="true" /><span><strong>直拍收藏</strong><span>把喜欢的舞台留在这里</span></span><ChevronRight size={18} aria-hidden="true" /></Link>
      <Link to="/gallery"><Images aria-hidden="true" /><span><strong>照片墙</strong><span>翻看团体照与个人收藏</span></span><ChevronRight size={18} aria-hidden="true" /></Link>
    </div>
    <div className="credit-row"><SourceLink href={groupSource}>团体资料来源</SourceLink><SourceLink href="https://kpopping.com/kpics/hearts2hearts-digital-single-rude-concept-photos">RUDE! 宣传照出处</SourceLink></div>
  </>
}

export function MembersPage() {
  const gridRef = useRef<HTMLDivElement>(null)
  useRevealOnView(gridRef)
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef })
  return <section className="interior-page">
    <Heading label="成员档案" heading="h1">Meet the <i>Hearts</i></Heading>
    <p className="page-description">点开成员卡片，查看生日、官方照片与相关收藏，也可一键切换全部成员的回归定妆照。</p>
    <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} />
    <div ref={gridRef} className="member-grid expanded-grid">
      {members.map((member, order) => <MemberCard key={member.id} member={member} order={order} photoSet={displaySet} failedSrcs={failedSrcs} swap={swap} />)}
    </div>
    <PositionLinesPanel />
    <div className="credit-row"><SourceLink href={profileSource}>官方成员资料</SourceLink></div>
  </section>
}

export function MemberPage() {
  const { memberId } = useParams()
  const index = members.findIndex((member) => member.id === memberId)
  const member = members[index]
  const portraitRef = useRef<HTMLDivElement>(null)
  const { requestedSet, displaySet, isLoading, failedSrcs, swap, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'detail', memberId: member?.id ?? 'jiwoo', photoRef: portraitRef })
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    setSelected(null)
  }, [memberId])

  useEffect(() => {
    if (!member) return
    let active = true
    setEntries(null)
    setError(false)
    readMemberEntries(member.id).then((data) => { if (active) setEntries(data) }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [member])

  if (!member) return <MissingPage />
  const previous = members[(index + members.length - 1) % members.length]
  const next = members[(index + 1) % members.length]
  const related = (entries ?? []).filter((entry) => entry.member === member.id)
  const fancams = related.filter((entry) => entry.kind === 'fancam')
  const photos = related.filter((entry) => entry.kind === 'photo')
  const stagePick = memberStagePicks[member.id]
  const activities = memberActivities
    .filter((item) => item.members.includes(member.id))
    .sort((first, second) => second.date.localeCompare(first.date))
  return <section className="interior-page">
    <Link to="/members" className="text-link back-link"><ChevronLeft size={16} aria-hidden="true" /> 全部成员</Link>
    <div className="profile-card" key={member.id}>
      <div className="profile-photo" ref={portraitRef}><MemberPortrait member={member} photoSet={displaySet} failedSrcs={failedSrcs} swap={swap} variant="detail" /></div>
      <div className="profile-info">
        <div className="profile-title"><Heading label={`成员档案 · ${member.number}`} heading="h1">{member.name}</Heading></div>
        <p className="profile-korean"><span lang="ko">{member.korean}</span> · <span lang="ja">{member.japanese}</span></p>
        <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} compact />
        <dl className="profile-facts">
          <div><dt>团体</dt><dd>Hearts2Hearts</dd></div>
          <div><dt>生日</dt><dd><time dateTime={member.birth}>{displayDate(member.birth)}</time></dd></div>
          <div><dt>出道日期</dt><dd><time dateTime={debutDate}>{displayDate(debutDate)}</time></dd></div>
          <div><dt>队内定位</dt><dd>{member.role}</dd></div>
          {member.origin.hometown && <div><dt>出身地</dt><dd>{member.origin.hometown}</dd></div>}
          {member.origin.birthplace && <div><dt>出生地</dt><dd>{member.origin.birthplace}</dd></div>}
          {member.origin.grewUpIn && <div><dt>成长地</dt><dd>{member.origin.grewUpIn}</dd></div>}
        </dl>
        <div className="profile-actions">
          <Link to={`/fancams?member=${member.id}`} className="button primary"><Video size={16} aria-hidden="true" /> 成员直拍</Link>
          <Link to={`/gallery?member=${member.id}`} className="button secondary"><Images size={16} aria-hidden="true" /> 成员照片</Link>
        </div>
        <div className="panel-links">
          <SourceLink href={profileSource}>官方成员资料</SourceLink>
          {member.roleSource && <SourceLink href={member.roleSource.url}>{member.roleSource.label}</SourceLink>}
          {member.origin.sources.map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}
        </div>
      </div>
    </div>
    {stagePick && <section className="backup-panel viewing-guide">
      <h2>第一支直拍</h2>
      <SourceLink href={stagePick.url}>{stagePick.title} · {stagePick.source}</SourceLink>
      <p>{stagePick.reason}</p>
    </section>}
    <section className="backup-panel member-activities" aria-labelledby="member-activities-heading">
      <div className="collection-panel-head">
        <h2 id="member-activities-heading"><CalendarDays size={18} aria-hidden="true" /> 个人与小分队活动年表</h2>
        <span className="muted">{activities.length > 0 ? `${activities.length} 项公开记录` : '待补充'}</span>
      </div>
      {activities.length > 0 ? (
        <ol className="member-activity-list">
          {activities.map((item) => {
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
      ) : (
        <p className="muted">该成员的公开活动资料待补充</p>
      )}
    </section>
    <div className="era-collections member-collections">
      <section className="backup-panel"><div className="collection-panel-head"><h2><Film size={18} aria-hidden="true" /> 成员直拍</h2><Link className="text-link" to={`/fancams?member=${member.id}&add=1`}>添加直拍</Link></div>
        {fancams.map((entry) => {
          const era = releases.find((item) => item.id === entry.releaseId)?.title
          return <div className="member-fancam-row" key={entry.id}>
            <SourceLink href={webUrl(entry.url)}>{entry.title}</SourceLink>
            {(era || entry.date) && <span className="muted">{[era, entry.date ? displayDate(entry.date) : ''].filter(Boolean).join(' · ')}</span>}
          </div>
        })}
        {fancams.length === 0 && <p>{error ? '无法读取本地收藏。' : entries ? '还没有关联的直拍。' : '正在读取收藏…'}</p>}
      </section>
      <section className="backup-panel"><div className="collection-panel-head"><h2><Images size={18} aria-hidden="true" /> 成员照片</h2><Link className="text-link" to={`/gallery?member=${member.id}&add=1`}>添加照片</Link></div>
        {photos.length > 0 ? <div className="era-thumbnails">{photos.map((entry) => <button className="collection-image" key={entry.id} onClick={() => setSelected(entry.id)} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} /></button>)}</div>
          : <p>{error ? '无法读取本地收藏。' : entries ? '还没有关联的照片。' : '正在读取收藏…'}</p>}
      </section>
    </div>
    {selected && <PhotoLightbox photos={photos} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
    <nav className="profile-neighbors" aria-label="切换成员">
      <Link className="button secondary" to={`/members/${previous.id}`}><ChevronLeft size={18} aria-hidden="true" />{previous.name}</Link>
      <Link className="button secondary" to={`/members/${next.id}`}>{next.name}<ChevronRight size={18} aria-hidden="true" /></Link>
    </nav>
  </section>
}

export function AlbumsPage({ selected, year, listScroll, onYearChange, onOpen, onClose }: {
  selected?: string; year: string; listScroll?: number
  onYearChange: (year: string) => void; onOpen: (id: string) => void; onClose: () => void
}) {
  const grid = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const previous = useRef<{ id: string; scroll?: number } | undefined>(undefined)
  const release = releases.find((entry) => entry.id === selected)
  const shown = releases.filter((entry) => year === 'all' || entry.date.startsWith(year)).reverse()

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
    <p className="page-description">已收录的音乐发行。选择封面可查看简介、曲目和来源。</p>
    <YearFilter year={year} setYear={onYearChange} />
    <div className="album-grid" ref={grid}>
      {shown.map((entry) => <button className="album-card" key={entry.id} data-release={entry.id} type="button" onClick={() => onOpen(entry.id)}>
        <span className="album-cover"><Cover title={entry.title} image={entry.image} thumbnail /></span>
        <span className="album-label"><strong>{entry.title}</strong><span>{entry.type}<ReleaseDate release={entry} /></span></span>
      </button>)}
    </div>
    {release && <AlbumDetails key={release.id} release={release} grid={grid} fromList={listScroll !== undefined} onClose={onClose} />}
  </section>
}

function YearFilter({ year, setYear }: { year: string; setYear: (year: string) => void }) {
  const years = [...new Set(releases.map((entry) => entry.date.slice(0, 4)))].reverse()
  return <div className="filter-pills" aria-label="按年份筛选">
    {['all', ...years].map((option) => <button key={option} type="button" aria-pressed={year === option} onClick={() => setYear(option)}>{option === 'all' ? '全部年份' : option}</button>)}
  </div>
}

export function TimelinePage() {
  const [year, setYear] = useState('all')
  const timeline = useRef<HTMLDivElement>(null)
  useRevealOnView(timeline, year)
  const years = [...new Set(releases.map((entry) => entry.date.slice(0, 4)))].filter((entry) => year === 'all' || entry === year).reverse()
  return <section className="interior-page">
    <Heading label="回归时间线" heading="h1">Through the <i>Eras</i></Heading>
    <p className="page-description">从《The Chase》出道开始，回看主要发行与合作单曲。</p>
    <YearFilter year={year} setYear={setYear} />
    <div className="timeline" ref={timeline}>{years.map((value) => <section className="timeline-year" key={value}>
      <h2>{value}</h2>
      <ol>{releases.filter((entry) => entry.date.startsWith(value)).reverse().map((entry) => <li key={entry.id} data-reveal-id={entry.id}>
        <span className="timeline-dot" aria-hidden="true" />
        <ReleaseDate release={entry} />
        <div><span className="timeline-type">{entry.type}</span><h3>{entry.title}</h3><p>{entry.description}</p></div>
        <Link className="text-link" to={`/timeline/${entry.id}`}>回归专题 <Disc3 size={16} aria-hidden="true" /></Link>
      </li>)}</ol>
    </section>)}</div>
  </section>
}

export function MissingPage() {
  return <section className="interior-page missing-page">
    <EyesHeart />
    <h1>页面未找到</h1>
    <Link className="button primary" to="/">返回首页</Link>
  </section>
}

