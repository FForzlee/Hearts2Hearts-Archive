import { useEffect, useRef, useState } from 'react'
import { Award, CalendarDays, ChevronLeft, ChevronRight, Disc3, Film, Heart, Images, Loader2, Sparkles, Video } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { readEntries, webUrl, type Entry } from './collection'
import { debutDate, displayDate, featuredReleases, groupProfile, groupSource, media, memberPhotoSets, memberPhotoVariant, members, officialLinks, positionLines, profileSource, releases, type MemberPhotoSet } from './data'
import { useCoordinatedPhotoSet } from './memberPhotos'
import { CollectionImage, Cover, EyesHeart, Heading, MemberCard, Modal, Photo, PhotoLightbox, ReleaseDate, ReleaseSources, SourceLink } from './ui'
import { RewatchSection } from './ArchiveExtras'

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
  const { requestedSet, displaySet, isLoading, failedSrcs, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef })
  return <>
    <section className="hero" aria-labelledby="hero-title">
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
      </div>
      <figure className="hero-frame">
        <span className="photo-tape" aria-hidden="true" />
        <Photo src={media('rude-group')} alt="Hearts2Hearts 八位成员的 RUDE! 时期宣传合照" eager />
        <figcaption><span>RUDE!</span><span>2026.02.20 <Heart size={13} aria-hidden="true" /></span></figcaption>
      </figure>
      <div className="hero-index" aria-hidden="true"><Sparkles size={15} /> FROM HEART TO HEART</div>
    </section>
    <section className="home-section" id="members">
      <div className="section-header">
        <Heading label="成员档案">Meet the <i>Hearts</i></Heading>
        <Link className="text-link" to="/members">全部成员 <ChevronRight size={15} aria-hidden="true" /></Link>
      </div>
      <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} />
      <div ref={gridRef} className={`member-grid ${isLoading ? 'is-switching' : ''}`}>
        {members.map((member) => <MemberCard key={member.id} member={member} photoSet={displaySet} failed={failedSrcs.has(memberPhotoVariant(member.id, displaySet, 'card'))} />)}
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
          <span className="featured-cover"><Cover title={release.title} image={release.image} /></span>
          <span><small>{release.type}</small><strong>{release.title}</strong><ReleaseDate release={release} /></span>
          <ChevronRight className="featured-chevron" size={18} aria-hidden="true" />
        </Link>,
      )}</div>
    </section>
    <RewatchSection />
    <section className="home-section home-s2u">
      <div className="section-header">
        <Heading label="S2U 档案室">Archive &amp; <i>Channels</i></Heading>
        <Link className="text-link" to="/archive">荣誉大事记 · 团综 <ChevronRight size={15} aria-hidden="true" /></Link>
      </div>
      <div className="s2u-card">
        <div className="s2u-card-head">
          <div>
            <strong>官方粉丝名：{groupProfile.fandomName}</strong>
            <p className="muted">{groupProfile.fanlight}</p>
          </div>
          <Link className="button secondary" to="/archive"><Award size={16} aria-hidden="true" /> 查看大事记与团综</Link>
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
  const { requestedSet, displaySet, isLoading, failedSrcs, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'card', gridRef })
  return <section className="interior-page">
    <Heading label="成员档案" heading="h1">Meet the <i>Hearts</i></Heading>
    <p className="page-description">点开成员卡片，查看生日、官方照片与相关收藏，也可一键切换全部成员的回归定妆照。</p>
    <MemberPhotoSetSwitch value={requestedSet} displayValue={displaySet} loading={isLoading} onChange={selectPhotoSet} />
    <div ref={gridRef} className={`member-grid expanded-grid ${isLoading ? 'is-switching' : ''}`}>
      {members.map((member) => <MemberCard key={member.id} member={member} photoSet={displaySet} failed={failedSrcs.has(memberPhotoVariant(member.id, displaySet, 'card'))} />)}
    </div>
    <PositionLinesPanel />
    <div className="credit-row"><SourceLink href={profileSource}>官方成员资料</SourceLink></div>
  </section>
}

export function MemberPage() {
  const { memberId } = useParams()
  const index = members.findIndex((member) => member.id === memberId)
  const member = members[index]
  const { requestedSet, displaySet, isLoading, failedSrcs, selectPhotoSet } = useCoordinatedPhotoSet({ variant: 'detail', memberId: member?.id ?? 'jiwoo' })
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    setSelected(null)
  }, [memberId])

  useEffect(() => {
    let active = true
    readEntries().then((data) => { if (active) setEntries(data) }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [])

  if (!member) return <MissingPage />
  const previous = members[(index + members.length - 1) % members.length]
  const next = members[(index + 1) % members.length]
  const related = (entries ?? []).filter((entry) => entry.member === member.id)
  const fancams = related.filter((entry) => entry.kind === 'fancam')
  const photos = related.filter((entry) => entry.kind === 'photo')
  const activeSet = memberPhotoSets.find((item) => item.id === displaySet) ?? memberPhotoSets[0]
  const detailSrc = memberPhotoVariant(member.id, displaySet, 'detail')
  return <section className="interior-page">
    <Link to="/members" className="text-link back-link"><ChevronLeft size={16} aria-hidden="true" /> 全部成员</Link>
    <div className="profile-card">
      <div className={`profile-photo ${isLoading ? 'is-switching' : ''}`}><Photo src={detailSrc} alt={`${member.name} ${activeSet.label}定妆照`} failed={failedSrcs.has(detailSrc)} eager /></div>
      <div className="profile-info">
        <Heading label={`成员档案 · ${member.number}`} heading="h1">{member.name}</Heading>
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

export function AlbumsPage({ selected, onSelect }: { selected: string | null; onSelect: (id: string | null) => void }) {
  const [year, setYear] = useState('all')
  const release = releases.find((entry) => entry.id === selected)
  const shown = releases.filter((entry) => year === 'all' || entry.date.startsWith(year)).reverse()
  return <section className="interior-page">
    <Heading label="专辑与单曲" heading="h1">Discography</Heading>
    <p className="page-description">已收录的音乐发行。选择封面可查看简介、曲目和来源。</p>
    <YearFilter year={year} setYear={setYear} />
    <div className="album-grid">
      {shown.map((entry) => <button className="album-card" key={entry.id} onClick={() => onSelect(entry.id)}>
        <span className="album-cover"><Cover title={entry.title} image={entry.image} /></span>
        <span className="album-label"><strong>{entry.title}</strong><span>{entry.type}<ReleaseDate release={entry} /></span></span>
      </button>)}
    </div>
    {release && <Modal title={release.title} onClose={() => onSelect(null)}>
      <div className="release-details">
        <div className="release-detail-cover"><Cover title={release.title} image={release.image} /></div>
        <div><p className="release-meta">{release.type} · <ReleaseDate release={release} /></p><p>{release.description}</p><ReleaseSources release={release} /></div>
      </div>
      <h3>曲目</h3>
      {release.tracks ? <ol className="tracklist">{release.tracks.map((track) => <li key={track}>{track}</li>)}</ol> : <p className="muted">曲目列表待补充</p>}
      {release.editions && <><h3>发行版本与配置</h3><ul className="edition-list">{release.editions.map((edition) => <li key={edition}>{edition}</li>)}</ul></>}
      <Link className="text-link" to={`/timeline/${release.id}`}>查看回归专题</Link>
    </Modal>}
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
  const years = [...new Set(releases.map((entry) => entry.date.slice(0, 4)))].filter((entry) => year === 'all' || entry === year).reverse()
  return <section className="interior-page">
    <Heading label="回归时间线" heading="h1">Through the <i>Eras</i></Heading>
    <p className="page-description">从《The Chase》出道开始，回看主要发行与合作单曲。</p>
    <YearFilter year={year} setYear={setYear} />
    <div className="timeline">{years.map((value) => <section className="timeline-year" key={value}>
      <h2>{value}</h2>
      <ol>{releases.filter((entry) => entry.date.startsWith(value)).reverse().map((entry) => <li key={entry.id}>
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

