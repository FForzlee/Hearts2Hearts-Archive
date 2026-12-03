import { useState } from 'react'
import { lyricsByTrack, type Release, type LyricVersion } from './data'
import { SourceLink } from './ui'

const creditRoles = [['lyrics', '作词'], ['composition', '作曲'], ['arrangement', '编曲']] as const

function ExpandableLyrics({ track, lyrics }: {
  track: string
  lyrics: Extract<LyricVersion, { mode: 'text' | 'embed' }>
}) {
  const [open, setOpen] = useState(false)
  const label = lyrics.mode === 'embed' ? lyrics.videoLabel : '歌词原文'
  const summaryLabel = lyrics.mode === 'embed' ? `查看歌词 · ${label}` : label
  return <details className="track-lyrics-details" onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary aria-label={`${track} · ${summaryLabel}`}>{summaryLabel}</summary>
    <div className="track-lyrics-content">
      {lyrics.mode === 'text' ? <>
        <div className="track-lyrics-text">{lyrics.text}</div>
        <p className="muted">{lyrics.credit}</p>
        <SourceLink href={lyrics.url}>{lyrics.platform}</SourceLink>
      </> : <>
        {open && <iframe src={lyrics.embedUrl} title={`${track} · ${label}`} allow="encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
        <SourceLink href={lyrics.url}>在 {lyrics.platform} 观看</SourceLink>
        <SourceLink href={lyrics.readingSource.url}>{lyrics.readingSource.label}</SourceLink>
      </>}
    </div>
  </details>
}

export function ReleaseTracks({ tracks, trackDetails }: Pick<Release, 'tracks' | 'trackDetails'>) {
  if (!tracks?.length) return <p className="muted">曲目列表待补充</p>

  return <ol className={trackDetails ? 'tracklist tracklist-detailed' : 'tracklist'}>
    {tracks.map((track) => {
      const lyrics = lyricsByTrack.get(track)
      const details = trackDetails?.[track]
      const history = details?.releaseHistory
      return <li key={track}>
        {trackDetails ? <strong lang="en">{track}</strong> : <span>{track}</span>}
        {trackDetails && <>
          <dl className="track-credits">{creditRoles.map(([role, label]) => <div key={role}>
            <dt>{label}</dt><dd>{details?.[role]?.join(' / ') || '暂未核实'}</dd>
          </div>)}</dl>
          {details && <div className="panel-links">{details.creditSources.map(({ label, url }) => <SourceLink href={url} key={url}>{label}</SourceLink>)}</div>}
          {history && <div className="track-release-history">
            <p>{history.description}</p>
            <div className="panel-links">{history.sources.map(({ label, url }) => <SourceLink href={url} key={url}>{label}</SourceLink>)}</div>
          </div>}
        </>}
        {lyrics?.mode === 'external' && <a className="source-link track-lyrics-link" href={lyrics.url}
          target="_blank" rel="noreferrer" aria-label={`${track} · 在 ${lyrics.platform} 查看歌词`}>
          在 {lyrics.platform} 查看歌词
        </a>}
        {lyrics?.mode === 'pending' && <span className="muted track-lyrics-link">歌词来源待补</span>}
        {(lyrics?.mode === 'text' || lyrics?.mode === 'embed') && <ExpandableLyrics track={track} lyrics={lyrics} />}
      </li>
    })}
  </ol>
}

export function ReleaseEditions({ release, heading = 'h3' }: { release: Release; heading?: 'h2' | 'h3' }) {
  if (!release.editions) return null
  const HeadingTag = heading
  return <>
    <HeadingTag className={heading === 'h3' ? 'era-subhead' : undefined}>发行版本与配置</HeadingTag>
    <ul className="edition-list">{release.editions.map((edition) => <li key={edition}>{edition}</li>)}</ul>
    {release.editionDetails && <div className="edition-details">
      {release.editionDetails.map(({ name, note, fixed, random, source }) => <details key={name}>
        <summary>{name}</summary>
        <div className="edition-config">
          {note && <p className="muted">{note}</p>}
          <dl>
            <dt>固定配置</dt><dd><ul>{fixed.map((item) => <li key={item}>{item}</li>)}</ul></dd>
            <dt>随机封入</dt><dd><ul>{random.map((item) => <li key={item}>{item}</li>)}</ul></dd>
          </dl>
          <SourceLink href={source.url}>{source.label}</SourceLink>
        </div>
      </details>)}
    </div>}
    {release.storeBenefits && <details className="edition-benefits">
      <summary>店铺特典</summary>
      <ul>{release.storeBenefits.map(({ channel, detail, source }) => <li key={channel}>
        <strong>{channel}</strong><p>{detail}</p><SourceLink href={source.url}>{source.label}</SourceLink>
      </li>)}</ul>
    </details>}
  </>
}
