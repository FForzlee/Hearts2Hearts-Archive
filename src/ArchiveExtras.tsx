import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from 'react'
import { Award, ChevronDown, ChevronLeft, Clapperboard, Film, Globe, Heart, Images, Pencil, Play, Tv } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { emptyRewatch, readEntries, readEntry, readRewatch, saveRewatch, type Entry, type Rewatch } from './collection'
import { displayDate, groupProfile, media, milestoneCategories, milestones, officialLinks, releaseMedia, releaseProductionNotes, releases, releaseStages, releaseVideoLabels, releaseVideos, varietySeries, type ComebackProductionNote, type EraStage, type Milestone } from './data'
import { useRevealOnView } from './motion'
import { ReleaseTracks } from './ReleaseTracks'
import { CollectionImage, Cover, Heading, Modal, Photo, PhotoLightbox, ReleaseDate, ReleaseSources, SourceLink } from './ui'

const CalendarSchedule = lazy(() => import('./CalendarSchedule'))

const archiveSections = [
  ['milestones', '大事记'],
  ['variety', '团综'],
  ['calendar', '行程'],
  ['channels', '应援与渠道'],
] as const

export function EraPage() {
  const { releaseId } = useParams()
  const release = releases.find((item) => item.id === releaseId)
  const [entries, setEntries] = useState<Entry[] | null>(null)
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    setSelected(null)
  }, [releaseId])

  useEffect(() => {
    let active = true
    readEntries().then((data) => { if (active) setEntries(data) }).catch(() => { if (active) setError(true) })
    return () => { active = false }
  }, [])

  if (!release) return <section className="interior-page missing-page"><h1>回归专题未找到</h1><Link className="button primary" to="/timeline">返回时间线</Link></section>
  const related = (entries ?? []).filter((entry) => entry.releaseId === release.id)
  const photos = related.filter((entry) => entry.kind === 'photo')
  const fancams = related.filter((entry) => entry.kind === 'fancam')
  const video = releaseVideos[release.id]
  const videoLabel = releaseVideoLabels[release.id] ?? '官方 MV'
  const mediaList = releaseMedia[release.id] ?? []
  const stages = releaseStages[release.id] ?? []
  const notes = releaseProductionNotes[release.id]
  const guide = mediaList.filter((item) => item.watchReason)
  const otherMedia = mediaList.filter((item) => !item.watchReason && !stages.some(({ videoId }) => videoId === item.id))
  const banner = release.id === 'chase' ? 'debut-group' : release.id === 'rude' ? 'rude-group' : release.id === 'iconic' ? 'group' : undefined
  return <section className="interior-page era-page">
    <Link className="text-link back-link" to="/timeline"><ChevronLeft size={16} aria-hidden="true" /> 回归时间线</Link>
    <div className="era-hero" key={release.id}>
      <div className="era-intro">
        <Heading label={release.type} heading="h1">{release.title}</Heading>
        <p className="era-date"><ReleaseDate release={release} /></p>
        <p className="page-description">{release.description}</p>
        {video && <a className="button primary" href={`https://www.youtube.com/watch?v=${video}`} target="_blank" rel="noreferrer"><Play size={18} aria-hidden="true" /> {videoLabel}</a>}
        {!video && <p className="muted">官方视频链接待补充。</p>}
      </div>
      <div className={`era-image ${banner ? 'era-banner' : ''}`}>{banner ? <Photo src={media(banner)} alt={`${release.title} 团体宣传照`} eager /> : <Cover title={release.title} image={release.image} eager />}</div>
    </div>
    {guide.length > 0 && <section className="backup-panel viewing-guide">
      <h2>新粉观看路线</h2>
      <ol className="viewing-steps">
        {guide.map((item) => <li key={item.id}>
          <SourceLink href={`https://www.youtube.com/watch?v=${item.id}`}>{item.title}</SourceLink>
          <p>{item.watchReason}</p>
        </li>)}
      </ol>
    </section>}
    {stages.length > 0 && <StageChronicle stages={stages} />}
    {notes && <ProductionNotes notes={notes} />}
    <div className="era-body">
      <section className="backup-panel era-tracks">
        <div className="era-cover"><Cover title={release.title} image={release.image} thumbnail /></div>
        <div>
          <h2>曲目</h2>
          <ReleaseTracks key={release.id} tracks={release.tracks} trackDetails={release.trackDetails} />
          {release.editions && <>
            <h3 className="era-subhead">发行版本与配置</h3>
            <ul className="edition-list">{release.editions.map((edition) => <li key={edition}>{edition}</li>)}</ul>
          </>}
          <ReleaseSources release={release} />
        </div>
      </section>
      <div className="era-collections">
        <section className="backup-panel"><div className="collection-panel-head"><h2><Film size={18} aria-hidden="true" /> 相关直拍</h2><div className="panel-links"><Link className="text-link" to={`/fancams?release=${release.id}&add=1`}>添加直拍</Link><Link className="text-link" to={`/fancams?release=${release.id}`}>查看收藏</Link></div></div>
          {fancams.map((entry) => <SourceLink href={entry.url} key={entry.id}>{entry.title}</SourceLink>)}
          {fancams.length === 0 && <p>{error ? '无法读取本地收藏。' : entries ? '还没有关联的直拍。' : '正在读取收藏…'}</p>}
        </section>
        <section className="backup-panel"><div className="collection-panel-head"><h2><Images size={18} aria-hidden="true" /> 相关照片</h2><div className="panel-links"><Link className="text-link" to={`/gallery?release=${release.id}&add=1`}>添加照片</Link><Link className="text-link" to={`/gallery?release=${release.id}`}>查看照片墙</Link></div></div>
          {photos.length > 0 ? <div className="era-thumbnails">{photos.map((entry) => <button className="collection-image" key={entry.id} onClick={() => setSelected(entry.id)} aria-label={`查看照片：${entry.title}`}><CollectionImage entry={entry} /></button>)}</div>
            : <p>{error ? '无法读取本地收藏。' : entries ? '还没有关联的照片。' : '正在读取收藏…'}</p>}
        </section>
      </div>
    </div>
    {otherMedia.length > 0 && <section className="backup-panel era-media-panel">
      <div className="collection-panel-head"><h2><Clapperboard size={18} aria-hidden="true" /> {guide.length ? '其他影音' : '影音选录'}</h2><span className="muted">{otherMedia.length} 支视频</span></div>
      <div className="era-media-grid">
        {otherMedia.map((item) => <a className="era-media-item" key={item.id} href={`https://www.youtube.com/watch?v=${item.id}`} target="_blank" rel="noreferrer">
          <span className="era-media-tag">{item.category}</span>
          <strong>{item.title}</strong>
        </a>)}
      </div>
    </section>}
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
  return (
    <section className="backup-panel production-notes" aria-labelledby="production-notes-heading">
      <div className="collection-panel-head">
        <h2 id="production-notes-heading"><Pencil size={18} aria-hidden="true" /> {notes.title}</h2>
        <span className="muted">{notes.sections.length} 节一手制作档案</span>
      </div>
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
    </section>
  )
}

export function ArchivePage() {
  const { search, hash } = useLocation()
  const requested = new URLSearchParams(search).get('section')
  const section = archiveSections.find(([id]) => id === requested)?.[0] ?? (hash === '#calendar' ? 'calendar' : 'milestones')

  return <section className="interior-page archive-page">
    <Heading label="组合资料" heading="h1" chineseFirst>S2U <i>Archive</i></Heading>
    <nav className="archive-nav" aria-label="资料分区">
      {archiveSections.map(([id, label]) => <Link key={id} className="button secondary" to={`/archive?section=${id}`} aria-current={section === id ? 'page' : undefined}>{label}</Link>)}
    </nav>
    {section === 'milestones' && <ArchiveMilestones />}
    {section === 'variety' && <ArchiveVariety />}
    {section === 'calendar' && <section className="archive-block" id="calendar" tabIndex={-1}>
      <Suspense fallback={<p role="status">正在载入组合行程…</p>}>
        <CalendarSchedule />
      </Suspense>
    </section>}
    {section === 'channels' && <ArchiveChannels />}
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
      <p className="muted">获奖纪录核查截至 <time dateTime="2026-12-01">2026.12.01</time></p>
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

function ArchiveVariety() {
  return (
    <section className="archive-block">
      <div className="section-header">
        <Heading label="团综与自制节目" chineseFirst>Variety &amp; <i>Series</i></Heading>
      </div>
      <div className="backup-grid variety-grid">
        {varietySeries.map((series) => {
          const hasEpisodeGuide = series.episodes.some((ep) => Boolean(ep.summary || ep.originalTitle || ep.highlights?.length))
          return (
            <article className={hasEpisodeGuide ? 'backup-panel variety-card variety-card-featured' : 'backup-panel variety-card'} key={series.id}>
              <div className="collection-panel-head">
                <div><span className="timeline-type">{series.subtitle}</span><h2><Tv size={17} aria-hidden="true" /> {series.title}</h2></div>
                <SourceLink href={`https://www.youtube.com/playlist?list=${series.playlistId}`}>播放列表</SourceLink>
              </div>
              <p>{series.description}</p>
              <div className={hasEpisodeGuide ? 'variety-episodes variety-episodes-rich' : 'variety-episodes'}>
                {series.episodes.map((ep) => (
                  hasEpisodeGuide ? (
                    <div className="variety-episode-rich" key={ep.videoId}>
                      <a className="variety-episode-head" href={`https://www.youtube.com/watch?v=${ep.videoId}`} target="_blank" rel="noreferrer">
                        <Play size={14} aria-hidden="true" />
                        <div className="variety-episode-titles">
                          <strong>{ep.label}</strong>
                          {ep.originalTitle && <span className="variety-episode-origin" lang="ko">{ep.originalTitle}</span>}
                        </div>
                        <time dateTime={ep.date}>{displayDate(ep.date)}</time>
                      </a>
                      {ep.summary && <p className="variety-episode-summary">{ep.summary}</p>}
                      {ep.highlights && ep.highlights.length > 0 && (
                        <div className="variety-highlights" aria-label="精彩片段时间戳">
                          {ep.highlights.map((item) => (
                            <a
                              className="variety-highlight-link"
                              key={item.seconds}
                              href={`https://www.youtube.com/watch?v=${ep.videoId}&t=${item.seconds}s`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a className="variety-episode" key={ep.videoId} href={`https://www.youtube.com/watch?v=${ep.videoId}`} target="_blank" rel="noreferrer">
                      <Play size={14} aria-hidden="true" />
                      <span>{ep.label}</span>
                      <time dateTime={ep.date}>{displayDate(ep.date)}</time>
                    </a>
                  )
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

async function readRewatchSelection(rewatch: Rewatch) {
  const [savedFancam, savedPhoto] = await Promise.all([readEntry(rewatch.fancamId), readEntry(rewatch.photoId)])
  const fancam = savedFancam?.kind === 'fancam' ? savedFancam : undefined
  const photo = savedPhoto?.kind === 'photo' ? savedPhoto : undefined
  return {
    rewatch: { ...rewatch, fancamId: fancam?.id ?? '', photoId: photo?.id ?? '' },
    fancam,
    photo,
  }
}

export function RewatchSection() {
  const [data, setData] = useState<Awaited<ReturnType<typeof readRewatchSelection>> | null>(null)
  const [choices, setChoices] = useState<Pick<Entry, 'id' | 'title' | 'kind'>[] | null>(null)
  const [opening, setOpening] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    readRewatch().then(async (rewatch) => {
      if (!active) return
      const selection = await readRewatchSelection(rewatch)
      if (active) setData(selection)
    }).catch(() => { if (active) setError('无法读取此浏览器的本地收藏。') })
    return () => { active = false }
  }, [])

  const rewatch = data?.rewatch ?? emptyRewatch
  const fancam = data?.fancam
  const photo = data?.photo
  const fancams = choices?.filter((entry) => entry.kind === 'fancam') ?? []
  const photos = choices?.filter((entry) => entry.kind === 'photo') ?? []

  async function openEditor() {
    if (opening) return
    setOpening(true)
    setError('')
    try {
      const entries = await readEntries()
      setChoices(entries.map(({ id, title, kind }) => ({ id, title, kind })))
    } catch {
      setError('无法读取可选收藏，请重试。')
    } finally {
      setOpening(false)
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!choices || busy) return
    const form = new FormData(event.currentTarget)
    const next = { fancamId: String(form.get('fancamId') ?? ''), photoId: String(form.get('photoId') ?? ''), note: String(form.get('note') ?? '').trim() }
    setBusy(true)
    setError('')
    try {
      const selection = await readRewatchSelection(next)
      await saveRewatch(selection.rewatch)
      setData(selection)
      setChoices(null)
    } catch {
      setError('保存失败，请重试。')
    } finally {
      setBusy(false)
    }
  }

  return <section className="home-section rewatch-section">
    <div className="section-header"><Heading label="最近重温">On <i>Repeat</i></Heading><button className="button secondary" type="button" disabled={!data} aria-busy={opening} onClick={() => void openEditor()}><Pencil size={16} aria-hidden="true" /> {opening ? '正在读取收藏…' : '编辑重温'}</button></div>
    <div className="rewatch-panel">
      {!fancam && !photo && !rewatch.note && !error && <p className="muted">{data ? '挑一支直拍或一张照片，再写一句想记下的话。' : '正在读取最近重温…'}</p>}
      {error && !choices && <p className="error-message" role="alert">{error}</p>}
      {rewatch.note && <p className="rewatch-note">{rewatch.note}</p>}
      {(fancam || photo) && <div className="rewatch-items">
        {fancam && <a className="rewatch-item" href={fancam.url} target="_blank" rel="noreferrer"><div><CollectionImage entry={fancam} /></div><span><Play size={15} aria-hidden="true" />{fancam.title}</span></a>}
        {photo && <button className="rewatch-item" type="button" onClick={() => setSelected(photo.id)}><div><CollectionImage entry={photo} /></div><span><Images size={15} aria-hidden="true" />{photo.title}</span></button>}
      </div>}
    </div>
    {selected && photo && <PhotoLightbox photos={[photo]} selected={selected} onSelect={setSelected} onClose={() => setSelected(null)} />}
    {choices && <Modal title="编辑最近重温" onClose={() => { if (!busy) { setChoices(null); setError('') } }}>
      <form className="entry-form" onSubmit={(event) => void submit(event)}>
        <label>直拍<span className="select-wrap"><select name="fancamId" defaultValue={fancam?.id ?? ''}><option value="">留空</option>{fancams.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span></label>
        <label>照片<span className="select-wrap"><select name="photoId" defaultValue={photo?.id ?? ''}><option value="">留空</option>{photos.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span></label>
        <label>一句推荐<textarea name="note" maxLength={420} rows={3} defaultValue={rewatch.note} /></label>
        {error && <p role="alert" className="error-message">{error}</p>}
        <div className="form-actions"><button className="button secondary" type="button" disabled={busy} onClick={() => { setChoices(null); setError('') }}>取消</button><button className="button primary" type="submit" disabled={busy}>保存重温</button></div>
      </form>
    </Modal>}
  </section>
}
