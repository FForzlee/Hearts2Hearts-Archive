import { useCallback, useRef, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import type { Release } from './data'
import { Cover, Modal, ReleaseDate, ReleaseSources, SourceLink } from './ui'

const creditRoles = [['lyrics', '作词'], ['composition', '作曲'], ['arrangement', '编曲']] as const

type AlbumMotion = {
  dialog: HTMLDialogElement
  body: HTMLElement
  cover: HTMLElement
  paper: HTMLElement
  origin: HTMLElement | null
  flight?: { element: HTMLElement; animation: Animation }
  coverAnimation?: Animation
  paperAnimation?: Animation
  bodyAnimation?: Animation
  closing: boolean
}

function visibleBounds(element: HTMLElement | null, clip?: HTMLElement) {
  if (!element?.isConnected) return
  const rect = element.getBoundingClientRect()
  const area = clip?.getBoundingClientRect()
  if (rect.width > 0 && rect.height > 0 && rect.bottom > (area?.top ?? 0) && rect.top < (area?.bottom ?? innerHeight)
    && rect.right > (area?.left ?? 0) && rect.left < (area?.right ?? innerWidth)) return rect
}

function clearFlight(motion: AlbumMotion) {
  const flight = motion.flight
  if (!flight) return
  motion.flight = undefined
  flight.animation.cancel()
  flight.element.remove()
  motion.cover.style.removeProperty('opacity')
}

function flyCover(motion: AlbumMotion, from: DOMRect, to: DOMRect, source: HTMLElement, timing: KeyframeAnimationOptions) {
  const element = source.cloneNode(true) as HTMLElement
  element.className = 'album-cover-flight'
  element.removeAttribute('style')
  element.setAttribute('aria-hidden', 'true')
  Object.assign(element.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` })
  const img = element.querySelector('img')
  if (img) img.loading = 'eager'
  motion.dialog.append(element)
  motion.cover.style.opacity = '0'
  const transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width}, ${to.height / from.height})`
  const animation = element.animate([{ transform: 'none' }, { transform }], { ...timing, fill: 'both' })
  motion.flight = { element, animation }
  void animation.finished.then(() => {
    if (motion.flight?.animation === animation) clearFlight(motion)
  }, () => {})
}

export function AlbumDetails({ release, grid, fromList, onClose }: {
  release: Release; grid: RefObject<HTMLDivElement | null>; fromList: boolean; onClose: () => void
}) {
  const active = useRef<AlbumMotion | null>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const paperRef = useRef<HTMLDivElement>(null)
  const closeRequested = useRef(false)

  const open = useCallback((dialog: HTMLDialogElement) => {
    const cover = coverRef.current
    const paper = paperRef.current
    const body = paper?.closest<HTMLElement>('.modal-body')
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!cover || !paper || !body || preference.matches || typeof dialog.animate !== 'function') return

    const origin = fromList
      ? grid.current?.querySelector<HTMLElement>(`[data-release="${CSS.escape(release.id)}"] .album-cover`) ?? null
      : null
    const motion: AlbumMotion = { dialog, body, cover, paper, origin, closing: false }
    active.current = motion
    const start = visibleBounds(origin)
    const end = cover.getBoundingClientRect()
    if (start && origin) {
      flyCover(motion, start, end, origin, { duration: 310, easing: 'cubic-bezier(.2,.75,.25,1)' })
    } else {
      motion.coverAnimation = cover.animate([{ transform: 'scale(.88) rotate(-3deg)', opacity: .65 }, { transform: 'none', opacity: 1 }],
        { duration: 310, easing: 'cubic-bezier(.2,.75,.25,1)' })
    }
    const inset = window.matchMedia('(max-width: 680px)').matches ? 'translateY(58px)' : 'translateX(-28%)'
    motion.paperAnimation = paper.animate([{ transform: inset, opacity: .12 }, { transform: 'none', opacity: 1 }],
      { duration: 355, delay: 95, easing: 'cubic-bezier(.18,.72,.25,1)', fill: 'backwards' })

    function revealPaper() {
      if (!motion.closing && motion.paperAnimation?.playState === 'running') motion.paperAnimation.finish()
    }
    function reduceMotion() {
      if (!preference.matches) return
      clearFlight(motion)
      motion.coverAnimation?.cancel()
      motion.paperAnimation?.cancel()
      motion.bodyAnimation?.finish()
    }
    paper.addEventListener('focusin', revealPaper)
    preference.addEventListener('change', reduceMotion)
    return () => {
      paper.removeEventListener('focusin', revealPaper)
      preference.removeEventListener('change', reduceMotion)
      clearFlight(motion)
      motion.coverAnimation?.cancel()
      motion.paperAnimation?.cancel()
      motion.bodyAnimation?.cancel()
      active.current = null
    }
  }, [fromList, grid, release.id])

  function close() {
    if (closeRequested.current) return
    closeRequested.current = true
    const motion = active.current
    if (!motion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }
    motion.closing = true
    const { transform, opacity } = getComputedStyle(motion.paper)
    const from = motion.flight?.element.getBoundingClientRect() ?? visibleBounds(motion.cover, motion.body)
    const to = visibleBounds(motion.origin)
    clearFlight(motion)
    motion.coverAnimation?.cancel()
    motion.paperAnimation?.cancel()
    motion.dialog.classList.add('is-sleeving')
    const inset = window.matchMedia('(max-width: 680px)').matches ? 'translateY(42px)' : 'translateX(-23%)'
    motion.paperAnimation = motion.paper.animate([{ transform, opacity }, { transform: inset, opacity: 0 }],
      { duration: 140, easing: 'ease-in', fill: 'forwards' })
    if (from && to && motion.origin) {
      const source = motion.cover.querySelector('img')?.naturalWidth ? motion.cover : motion.origin
      flyCover(motion, from, to, source, { delay: 85, duration: 175, easing: 'cubic-bezier(.38,0,.64,1)' })
    }
    motion.bodyAnimation = motion.body.animate([{ opacity: 1 }, { opacity: 0 }], { delay: 120, duration: 140, fill: 'forwards' })
    void motion.bodyAnimation.finished.then(onClose, () => {})
  }

  return <Modal title={release.title} className="album-dialog" onOpen={open} onClose={close}>
    <div className="album-booklet">
      <div className="release-detail-cover" ref={coverRef}><Cover title={release.title} image={release.image} eager /></div>
      <div className="album-paper" ref={paperRef}>
        <p className="release-meta">{release.type} · <ReleaseDate release={release} /></p>
        <p>{release.description}</p>
        <ReleaseSources release={release} />
        <h3>曲目</h3>
        {release.tracks ? <ol className={release.trackDetails ? 'tracklist tracklist-detailed' : 'tracklist'}>
          {release.tracks.map((track) => {
            if (!release.trackDetails) return <li key={track}>{track}</li>
            const details = release.trackDetails[track]
            const history = details?.releaseHistory
            return <li key={track}>
              <strong lang="en">{track}</strong>
              <dl className="track-credits">{creditRoles.map(([role, label]) => <div key={role}>
                <dt>{label}</dt><dd>{details?.[role]?.join(' / ') || '暂未核实'}</dd>
              </div>)}</dl>
              {details && <div className="panel-links">{details.creditSources.map(({ label, url }) => <SourceLink href={url} key={url}>{label}</SourceLink>)}</div>}
              {history && <div className="track-release-history">
                <p>{history.description}</p>
                <div className="panel-links">{history.sources.map(({ label, url }) => <SourceLink href={url} key={url}>{label}</SourceLink>)}</div>
              </div>}
            </li>
          })}
        </ol> : <p className="muted">曲目列表待补充</p>}
        {release.editions && <><h3>发行版本与配置</h3><ul className="edition-list">{release.editions.map((edition) => <li key={edition}>{edition}</li>)}</ul>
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
        </>}
        <Link className="text-link" to={`/timeline/${release.id}`}>查看回归专题</Link>
      </div>
    </div>
  </Modal>
}
