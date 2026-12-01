import { useEffect, useRef, useState, type KeyboardEventHandler, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Disc3, ExternalLink, ImageOff, Sparkles, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { displayDate, media, memberPhotoSets, memberPhotoVariant, resolveMediaUrl, type Member, type MemberPhotoSet, type Release } from './data'
import { webUrl, type Entry } from './collection'

export function EyesHeart({ className = '' }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true">
    <svg viewBox="235 0 85 70" fill="none">
      <path d="M306.978 37.7653C306.049 37.345 305.175 38.606 305.916 39.3029C310.253 44.2254 309.832 51.4599 304.036 54.3359C299.113 57.0129 292.62 53.816 290.695 48.8935C290.087 47.3338 289.489 45.5639 290.374 42.7431C290.795 41.4157 291.68 40.2763 292.897 39.3472C294.711 37.9644 299.854 35.8848 301.779 35.0773C311.215 31.1503 314.899 25.553 315.441 18.1305C316.005 10.343 311.779 2.46698 301.525 0.332049C296.381 -0.740949 290.596 1.01788 287.587 2.32318C284.423 3.69485 281.636 5.85191 280.264 6.99128C279.467 7.64392 279.213 8.79436 279.821 9.60187C281.647 12.2125 282.521 18.2522 282.41 20.2434C282.277 22.0686 284.224 23.2964 285.828 22.4225C288.074 21.2057 290.562 20.1991 292.532 19.3363C293.682 18.8496 294.102 17.4226 293.394 16.3938C292.432 14.9779 291.005 14.5465 290.562 12.489C289.733 6.84747 297.377 6.43818 301.503 9.19258C306.768 12.6328 308.626 17.5553 306.868 23.6393C305.883 27.0575 301.879 30.0884 298.151 30.8074C293.427 31.8804 290.529 30.8627 288.494 29.7565C286.038 28.4181 284.445 27.1128 283.251 29.3141C281.978 31.6592 280.087 39.0706 280.087 39.0706C279.744 40.1768 278.87 41.3051 277.709 41.3051H277.532C276.37 41.3051 275.496 40.1768 275.153 39.0706C275.153 39.0706 273.262 31.6702 271.99 29.3141C270.795 27.1128 269.202 28.4181 266.746 29.7565C264.722 30.8627 261.824 31.8804 257.089 30.8074C253.362 30.0773 249.357 27.0464 248.373 23.6393C246.614 17.5553 248.472 12.6328 253.738 9.19258C257.864 6.43818 265.518 6.84747 264.678 12.489C264.246 14.5465 262.819 14.9779 261.846 16.3938C261.138 17.4226 261.558 18.8385 262.709 19.3363C264.678 20.1991 267.167 21.2057 269.412 22.4225C271.016 23.2964 272.963 22.0686 272.83 20.2434C272.72 18.2522 273.594 12.2125 275.419 9.60187C276.016 8.79436 275.762 7.64392 274.976 6.99128C273.605 5.85191 270.817 3.68379 267.653 2.32318C264.656 1.02895 258.859 -0.740949 253.715 0.332049C243.472 2.46698 239.236 10.3541 239.8 18.1305C240.342 25.553 244.025 31.1393 253.461 35.0773C255.386 35.8737 260.53 37.9644 262.344 39.3472C263.561 40.2763 264.412 41.4268 264.866 42.7431C265.861 45.6303 265.065 49.159 262.93 51.8028C257.554 58.7607 244.943 54.5572 246.592 45.3759C246.658 44.1591 247.665 40.9622 249.368 39.3029C250.12 38.5949 249.224 37.345 248.306 37.7653C236.205 42.5772 234.357 59.535 246.238 65.1765C251.304 67.6323 257.996 67.2783 262.277 63.1854C266.171 59.4908 266.835 54.4798 269.268 50.0218C271.304 46.3935 275.131 46.8471 274.766 50.3647C273.881 58.8381 276.569 65.8403 280.253 69.6345C280.729 70.1212 281.425 70.088 281.99 69.734C282.963 69.1256 287.576 65.6743 287.576 63.7828C287.576 62.1124 283.317 60.6523 281.304 56.4709C279.821 53.3846 279.125 50.2763 280.983 48.1966C282.233 46.7918 284.125 47.6325 285.231 49.4356C286.79 51.9798 287.808 54.9886 289.191 57.4886C293.527 65.3867 301.215 68.9818 309.047 65.1765C320.927 59.535 319.08 42.5662 306.978 37.7653Z" fill="currentColor" />
    </svg>
  </span>
}

export function Heading({ label, children, heading = 'h2' }: { label: string; children: ReactNode; heading?: 'h1' | 'h2' }) {
  const Tag = heading
  return <div className="heading">
    <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> {label}</p>
    <Tag>{children}</Tag>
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

export function Photo({ src, alt, eager = false, failed: externalFailed = false }: { src?: string; alt: string; eager?: boolean; failed?: boolean }) {
  const [failed, setFailed] = useState<string | undefined>()
  if (!src || externalFailed || failed === src) {
    return <span className="image-placeholder" role="img" aria-label={`${alt} · 图片待补充`}><ImageOff size={20} aria-hidden="true" /><span>图片待补充</span></span>
  }
  return <img src={resolveMediaUrl(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(src)} />
}

export function CollectionImage({ entry, eager = false }: { entry: Entry; eager?: boolean }) {
  const [file, setFile] = useState<{ source: Blob; url: string } | null>(null)
  useEffect(() => {
    if (!entry.imageFile) return
    const url = URL.createObjectURL(entry.imageFile)
    setFile({ source: entry.imageFile, url })
    return () => URL.revokeObjectURL(url)
  }, [entry.imageFile])
  const src = file && file.source === entry.imageFile ? file.url : entry.imageUrl
  return <Photo src={src} alt={entry.title} eager={eager} />
}

export function PhotoLightbox({ photos, selected, onSelect, onClose }: { photos: Entry[]; selected: string; onSelect: (id: string) => void; onClose: () => void }) {
  const touch = useRef<{ x: number; y: number } | null>(null)
  const index = photos.findIndex((entry) => entry.id === selected)
  const photo = photos[index]
  if (!photo) return null

  function step(offset: number) {
    const next = photos[index + offset]
    if (next) onSelect(next.id)
  }

  return <Modal title={photo.title} className="lightbox" onClose={onClose} onKeyDown={(event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }}>
    <div className="lightbox-image" onTouchStart={(event) => {
      if (event.touches.length === 1) touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
    }} onTouchCancel={() => { touch.current = null }} onTouchEnd={(event) => {
      const start = touch.current
      const end = event.changedTouches[0]
      touch.current = null
      if (!start || !end) return
      const dx = end.clientX - start.x
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(end.clientY - start.y) * 1.4) step(dx < 0 ? 1 : -1)
    }}><CollectionImage entry={photo} eager /></div>
    {photos.length > 1 && <div className="lightbox-controls">
      <button className="icon-button" type="button" aria-label="上一张" disabled={index === 0} onClick={() => step(-1)}><ChevronLeft size={19} /></button>
      <span role="status">{index + 1} / {photos.length}</span>
      <button className="icon-button" type="button" aria-label="下一张" disabled={index === photos.length - 1} onClick={() => step(1)}><ChevronRight size={19} /></button>
    </div>}
    {photo.note && <p>{photo.note}</p>}
    {webUrl(photo.url) && <SourceLink href={webUrl(photo.url)}>查看出处</SourceLink>}
  </Modal>
}

export function MemberCard({ member, photoSet = 'official', failed = false }: { member: Member; photoSet?: MemberPhotoSet['id']; failed?: boolean }) {
  const set = memberPhotoSets.find((item) => item.id === photoSet)
  return <Link className="member-card" data-member-id={member.id} to={`/members/${member.id}`}>
    <span className="member-photo"><Photo src={memberPhotoVariant(member.id, photoSet, 'card')} alt={`${member.name} ${set?.label ?? '官方'}定妆照`} failed={failed} /></span>
    <span className="member-label"><strong>{member.name}</strong><span lang="ko">{member.korean}</span></span>
  </Link>
}

export function Cover({ title, image }: { title: string; image?: string }) {
  const src = image ? (image.startsWith('http://') || image.startsWith('https://') ? image : media(image)) : undefined
  return src
    ? <Photo src={src} alt={`${title} 封面`} />
    : <span className="cover-placeholder"><Disc3 size={42} strokeWidth={1} aria-hidden="true" /><span>封面待补充</span></span>
}

export function Modal({ title, onClose, children, className = '', onKeyDown }: { title: string; onClose: () => void; children: ReactNode; className?: string; onKeyDown?: KeyboardEventHandler<HTMLDialogElement> }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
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
