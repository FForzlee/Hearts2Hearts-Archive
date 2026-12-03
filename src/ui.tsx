import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEventHandler, type PointerEvent, type ReactNode, type Ref } from 'react'
import { ChevronLeft, ChevronRight, Disc3, ExternalLink, ImageOff, Sparkles, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { displayDate, media, mediaThumbnail, memberPhotoSets, memberPhotoVariant, memberPhotoVariantForSource, resolveMediaUrl, type Member, type MemberPhotoSet, type Release } from './data'
import { webUrl, type MediaEntry } from './mediaCatalog'
import type { MemberPhotoSwap } from './memberPhotos'

export function EyesHeart({ className = '' }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true">
    <svg viewBox="235 0 85 70" fill="none">
      <path d="M306.978 37.7653C306.049 37.345 305.175 38.606 305.916 39.3029C310.253 44.2254 309.832 51.4599 304.036 54.3359C299.113 57.0129 292.62 53.816 290.695 48.8935C290.087 47.3338 289.489 45.5639 290.374 42.7431C290.795 41.4157 291.68 40.2763 292.897 39.3472C294.711 37.9644 299.854 35.8848 301.779 35.0773C311.215 31.1503 314.899 25.553 315.441 18.1305C316.005 10.343 311.779 2.46698 301.525 0.332049C296.381 -0.740949 290.596 1.01788 287.587 2.32318C284.423 3.69485 281.636 5.85191 280.264 6.99128C279.467 7.64392 279.213 8.79436 279.821 9.60187C281.647 12.2125 282.521 18.2522 282.41 20.2434C282.277 22.0686 284.224 23.2964 285.828 22.4225C288.074 21.2057 290.562 20.1991 292.532 19.3363C293.682 18.8496 294.102 17.4226 293.394 16.3938C292.432 14.9779 291.005 14.5465 290.562 12.489C289.733 6.84747 297.377 6.43818 301.503 9.19258C306.768 12.6328 308.626 17.5553 306.868 23.6393C305.883 27.0575 301.879 30.0884 298.151 30.8074C293.427 31.8804 290.529 30.8627 288.494 29.7565C286.038 28.4181 284.445 27.1128 283.251 29.3141C281.978 31.6592 280.087 39.0706 280.087 39.0706C279.744 40.1768 278.87 41.3051 277.709 41.3051H277.532C276.37 41.3051 275.496 40.1768 275.153 39.0706C275.153 39.0706 273.262 31.6702 271.99 29.3141C270.795 27.1128 269.202 28.4181 266.746 29.7565C264.722 30.8627 261.824 31.8804 257.089 30.8074C253.362 30.0773 249.357 27.0464 248.373 23.6393C246.614 17.5553 248.472 12.6328 253.738 9.19258C257.864 6.43818 265.518 6.84747 264.678 12.489C264.246 14.5465 262.819 14.9779 261.846 16.3938C261.138 17.4226 261.558 18.8385 262.709 19.3363C264.678 20.1991 267.167 21.2057 269.412 22.4225C271.016 23.2964 272.963 22.0686 272.83 20.2434C272.72 18.2522 273.594 12.2125 275.419 9.60187C276.016 8.79436 275.762 7.64392 274.976 6.99128C273.605 5.85191 270.817 3.68379 267.653 2.32318C264.656 1.02895 258.859 -0.740949 253.715 0.332049C243.472 2.46698 239.236 10.3541 239.8 18.1305C240.342 25.553 244.025 31.1393 253.461 35.0773C255.386 35.8737 260.53 37.9644 262.344 39.3472C263.561 40.2763 264.412 41.4268 264.866 42.7431C265.861 45.6303 265.065 49.159 262.93 51.8028C257.554 58.7607 244.943 54.5572 246.592 45.3759C246.658 44.1591 247.665 40.9622 249.368 39.3029C250.12 38.5949 249.224 37.345 248.306 37.7653C236.205 42.5772 234.357 59.535 246.238 65.1765C251.304 67.6323 257.996 67.2783 262.277 63.1854C266.171 59.4908 266.835 54.4798 269.268 50.0218C271.304 46.3935 275.131 46.8471 274.766 50.3647C273.881 58.8381 276.569 65.8403 280.253 69.6345C280.729 70.1212 281.425 70.088 281.99 69.734C282.963 69.1256 287.576 65.6743 287.576 63.7828C287.576 62.1124 283.317 60.6523 281.304 56.4709C279.821 53.3846 279.125 50.2763 280.983 48.1966C282.233 46.7918 284.125 47.6325 285.231 49.4356C286.79 51.9798 287.808 54.9886 289.191 57.4886C293.527 65.3867 301.215 68.9818 309.047 65.1765C320.927 59.535 319.08 42.5662 306.978 37.7653Z" fill="currentColor" />
    </svg>
  </span>
}

export function Heading({ label, children, heading = 'h2', chineseFirst = false, focusRef }: { label: string; children: ReactNode; heading?: 'h1' | 'h2'; chineseFirst?: boolean; focusRef?: Ref<HTMLHeadingElement> }) {
  const Tag = heading
  if (chineseFirst) return <div className="heading heading-chinese">
    <Tag ref={focusRef} tabIndex={focusRef ? -1 : undefined}>{label}</Tag>
    <p className="heading-display" lang="en">{children}</p>
  </div>
  return <div className="heading">
    <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> {label}</p>
    <Tag ref={focusRef} tabIndex={focusRef ? -1 : undefined}>{children}</Tag>
  </div>
}

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="source-link" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={14} aria-hidden="true" /></a>
}

export function SectionLink({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const { pathname, search } = useLocation()
  return <Link className={className} to={{ pathname, search, hash: `#${id}` }} onClick={(event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    target.focus({ preventScroll: true })
    target.scrollIntoView()
  }}>{children}</Link>
}

export function ReleaseDate({ release }: { release: Release }) {
  return <time dateTime={release.date}>{displayDate(release.date)}{release.dateLabel && ` · ${release.dateLabel}`}</time>
}

export function ReleaseSources({ release }: { release: Release }) {
  return <div className="panel-links">
    <SourceLink href={release.source}>发行资料</SourceLink>
    {release.additionalSources?.map(({ label, url }) => <SourceLink key={url} href={url}>{label}</SourceLink>)}
  </div>
}

export function Photo({ src, alt, eager = false, failed: externalFailed = false, sources, sizes, fetchPriority, onSettled, emptyLabel = '照片暂未收录', canRetry = false, onRetry }: {
  src?: string; alt: string; eager?: boolean; failed?: boolean
  sources?: { src: string; width: number }[]; sizes?: string; fetchPriority?: 'high' | 'low' | 'auto'
  onSettled?: (src: string) => void; emptyLabel?: string; canRetry?: boolean; onRetry?: () => void
}) {
  const [failed, setFailed] = useState<string | undefined>()
  const [failedResponsive, setFailedResponsive] = useState<string | undefined>()
  const [retryCount, setRetryCount] = useState(0)
  if (!src) {
    return <span className="image-placeholder" role="img" aria-label={`${alt} · ${emptyLabel}`}><ImageOff size={20} aria-hidden="true" /><span>{emptyLabel}</span></span>
  }
  if (externalFailed || failed === src) {
    return <span className="image-placeholder is-error" role="img" aria-label={`${alt} · 图片未能加载`}>
      <ImageOff size={20} aria-hidden="true" />
      <span>图片未能加载</span>
      {canRetry && (
        <button
          type="button"
          className="button secondary image-retry-btn"
          onClick={() => {
            setFailed(undefined)
            setFailedResponsive(undefined)
            setRetryCount((count) => count + 1)
            onRetry?.()
          }}
        >
          重试
        </button>
      )}
    </span>
  }
  const srcSet = failedResponsive === src ? undefined : sources?.map((source) => `${resolveMediaUrl(source.src)} ${source.width}w`).join(', ')
  return <img key={`${src}-${retryCount}`} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={resolveMediaUrl(src)} alt={alt} loading={eager ? 'eager' : 'lazy'}
    fetchPriority={fetchPriority} decoding="async" onLoad={() => onSettled?.(src)} onError={() => {
      if (srcSet) setFailedResponsive(src)
      else {
        setFailed(src)
        onSettled?.(src)
      }
    }} />
}

const bundledCollectionThumbnails = new Map(
  ['debut-group', 'group', 'rude-group', 'fancam-jiwoo', 'fancam-carmen']
    .map((name) => [media(name), mediaThumbnail(name)]),
)

function useCollectionImage(entry?: MediaEntry) {
  const src = entry?.imageUrl ?? ''
  return memberPhotoVariantForSource(src) ?? { thumb: bundledCollectionThumbnails.get(src) ?? src, gallery: undefined, detail: src, original: undefined }
}

export function CollectionImage({ entry, eager = false, size = 'thumb' }: { entry: MediaEntry; eager?: boolean; size?: 'thumb' | 'gallery' | 'detail' }) {
  const image = useCollectionImage(entry)
  return <Photo src={size === 'gallery' ? image.gallery ?? image.thumb : image[size]} alt={entry.title} eager={eager} />
}

function galleryOriginTransform(dialog: HTMLDialogElement, stage: HTMLElement | null, origin: HTMLButtonElement) {
  if (!stage || !origin.isConnected) return
  const from = origin.getBoundingClientRect()
  if (!from.width || !from.height || from.bottom <= 0 || from.top >= innerHeight || from.right <= 0 || from.left >= innerWidth) return
  const panel = dialog.getBoundingClientRect()
  const to = stage.getBoundingClientRect()
  if (!to.width || !to.height) return
  const xScale = from.width / to.width
  const yScale = from.height / to.height
  const x = from.left - panel.left - (to.left - panel.left) * xScale
  const y = from.top - panel.top - (to.top - panel.top) * yScale
  return `translate(${x}px, ${y}px) scale(${xScale}, ${yScale})`
}

export function PhotoLightbox({ photos, selected, onSelect, onClose, origin }: { photos: MediaEntry[]; selected: string; onSelect: (id: string) => void; onClose: () => void; origin?: HTMLButtonElement }) {
  const touch = useRef<{ x: number; y: number } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const animation = useRef<Animation | null>(null)
  const closing = useRef(false)
  const [initialPhoto] = useState(selected)
  const [preview] = useState(() => {
    const img = origin?.querySelector('img')
    return img?.complete && img.naturalWidth ? img.currentSrc : undefined
  })
  const [settledSource, setSettledSource] = useState<string>()
  const index = photos.findIndex((entry) => entry.id === selected)
  const photo = photos[index]
  const image = useCollectionImage(photo)

  const openFromOrigin = useCallback((dialog: HTMLDialogElement) => {
    if (!origin) return
    dialogRef.current = dialog
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const start = !preference.matches && galleryOriginTransform(dialog, stageRef.current, origin)
    if (start && typeof dialog.animate === 'function') {
      animation.current = dialog.animate([
        { transform: start, opacity: 0.82 }, { transform: 'none', opacity: 1 },
      ], { duration: 280, easing: 'cubic-bezier(.18, .75, .25, 1)' })
    }
    function reduceMotion() {
      if (preference.matches) animation.current?.finish()
    }
    preference.addEventListener('change', reduceMotion)
    return () => {
      preference.removeEventListener('change', reduceMotion)
      animation.current?.cancel()
      animation.current = null
      dialogRef.current = null
    }
  }, [origin])

  if (!photo) return null

  function step(offset: number) {
    const next = photos[index + offset]
    if (next && !closing.current) onSelect(next.id)
  }

  function close() {
    if (closing.current) return
    closing.current = true
    const dialog = dialogRef.current
    if (!origin || !dialog || typeof dialog.animate !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }
    const { transform, opacity } = getComputedStyle(dialog)
    const current = { transform, opacity }
    animation.current?.cancel()
    const target = galleryOriginTransform(dialog, stageRef.current, origin)
    dialog.classList.add('is-returning')
    animation.current = dialog.animate([current, { transform: target ?? current.transform, opacity: 0 }], {
      duration: target ? 220 : 140, easing: 'cubic-bezier(.35, 0, .6, 1)', fill: 'forwards',
    })
    void animation.current.finished.then(onClose, () => {})
  }

  const showPreview = preview && selected === initialPhoto && (!image.detail || image.detail !== settledSource)
  return <Modal title={photo.title} className={origin ? 'lightbox gallery-lightbox' : 'lightbox'} onOpen={origin ? openFromOrigin : undefined} onClose={close} onKeyDown={(event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }}>
    <div ref={stageRef} className="lightbox-image" onTouchStart={(event) => {
      if (event.touches.length === 1) touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
    }} onTouchCancel={() => { touch.current = null }} onTouchEnd={(event) => {
      const start = touch.current
      const end = event.changedTouches[0]
      touch.current = null
      if (!start || !end) return
      const dx = end.clientX - start.x
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(end.clientY - start.y) * 1.4) step(dx < 0 ? 1 : -1)
    }}>
      <Photo key={photo.id} src={image.detail} alt={photo.title} eager canRetry onSettled={origin ? setSettledSource : undefined} />
      {showPreview && <img className="lightbox-preview" src={preview} alt="" aria-hidden="true" />}
    </div>
    {photos.length > 1 && <div className="lightbox-controls">
      <button className="icon-button" type="button" aria-label="上一张" disabled={index === 0} onClick={() => step(-1)}><ChevronLeft size={19} /></button>
      <span role="status">{index + 1} / {photos.length}</span>
      <button className="icon-button" type="button" aria-label="下一张" disabled={index === photos.length - 1} onClick={() => step(1)}><ChevronRight size={19} /></button>
    </div>}
    {photo.note && <p>{photo.note}</p>}
    {webUrl(photo.url) && <SourceLink href={webUrl(photo.url)}>查看出处</SourceLink>}
    {image.original && <SourceLink href={resolveMediaUrl(image.original)}>查看原图</SourceLink>}
  </Modal>
}

export function MemberPortrait({ member, photoSet, failedSrcs, swap, variant }: {
  member: Member; photoSet: MemberPhotoSet['id']; failedSrcs: ReadonlySet<string>; swap: MemberPhotoSwap | null; variant: 'card' | 'detail'
}) {
  const [retriedSrcs, setRetriedSrcs] = useState<ReadonlySet<string>>(() => new Set())
  const src = memberPhotoVariant(member.id, photoSet, variant)
  const previous = swap?.readySources.has(src) ? swap.previousSet : undefined
  return (previous ? [photoSet, previous] : [photoSet]).map((setId) => {
    const source = memberPhotoVariant(member.id, setId, variant)
    const label = memberPhotoSets.find((item) => item.id === setId)?.label ?? '官方'
    const outgoing = setId === previous
    return <span className={outgoing ? 'member-photo-previous' : 'member-photo-current'} key={source} aria-hidden={outgoing || undefined}>
      <Photo
        src={source}
        alt={`${member.name} ${label}定妆照`}
        eager={variant === 'detail'}
        failed={failedSrcs.has(source) && !retriedSrcs.has(source)}
        canRetry={variant === 'detail'}
        onRetry={() => setRetriedSrcs((prev) => new Set([...prev, source]))}
      />
    </span>
  })
}

export function MemberCard({ member, order, photoSet, failedSrcs, swap }: { member: Member; order: number; photoSet: MemberPhotoSet['id']; failedSrcs: ReadonlySet<string>; swap: MemberPhotoSwap | null }) {
  const reducedMotion = useRef<MediaQueryList | null>(null)

  function reflectPointer(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== 'mouse') return
    reducedMotion.current ??= window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.current.matches) return
    const card = event.currentTarget
    const rect = card.parentElement?.getBoundingClientRect()
    if (!rect?.width || !rect.height) return
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    card.style.setProperty('--foil-x', `${x * 100}%`)
    card.style.setProperty('--foil-y', `${y * 100}%`)
    card.style.setProperty('--tilt-x', `${(0.5 - y) * 12}deg`)
    card.style.setProperty('--tilt-y', `${(x - 0.5) * 14}deg`)
    card.dataset.tilting = ''
  }

  return <div className="member-card-entry" data-reveal-id={member.id} style={{ '--fan-order': order } as CSSProperties}>
    <Link className="member-card" data-member-id={member.id} to={`/members/${member.id}`} onPointerMove={reflectPointer}
      onPointerLeave={(event) => { delete event.currentTarget.dataset.tilting }}>
      <span className="member-photo"><MemberPortrait member={member} photoSet={photoSet} failedSrcs={failedSrcs} swap={swap} variant="card" /></span>
      <span className="member-label"><strong>{member.name}</strong><span lang="ko">{member.korean}</span></span>
    </Link>
  </div>
}

export function Cover({ title, image, eager = false, thumbnail = false, canRetry = false }: { title: string; image?: string; eager?: boolean; thumbnail?: boolean; canRetry?: boolean }) {
  const src = image ? (image.startsWith('http://') || image.startsWith('https://') ? image : (thumbnail ? mediaThumbnail(image) : media(image))) : undefined
  return src
    ? <Photo src={src} alt={`${title} 封面`} eager={eager} emptyLabel="封面暂未收录" canRetry={canRetry} />
    : <span className="cover-placeholder" role="img" aria-label={`${title} · 封面暂未收录`}><Disc3 size={42} strokeWidth={1} aria-hidden="true" /><span>封面暂未收录</span></span>
}

export function Modal({ title, onClose, children, className = '', onKeyDown, onOpen }: { title: string; onClose: () => void; children: ReactNode; className?: string; onKeyDown?: KeyboardEventHandler<HTMLDialogElement>; onOpen?: (dialog: HTMLDialogElement) => (() => void) | undefined }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    const cleanup = onOpen?.(element)
    return () => {
      cleanup?.()
      element.close()
    }
  }, [onOpen])
  return <dialog
    ref={dialog}
    className={`modal ${className}`}
    aria-label={title}
    onKeyDown={onKeyDown}
    onCancel={(event) => { event.preventDefault(); onClose() }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
  >
    <div className="modal-body">
      <div className="modal-header"><h2>{title}</h2><button className="icon-button" type="button" onClick={onClose} aria-label="关闭"><X size={20} /></button></div>
      {children}
    </div>
  </dialog>
}
