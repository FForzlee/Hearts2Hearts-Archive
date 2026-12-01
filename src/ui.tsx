import { useEffect, useRef, useState, type KeyboardEventHandler, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Disc3, ExternalLink, Heart, ImageOff, Sparkles, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { displayDate, media, memberPhotoSets, memberPhotoVariant, resolveMediaUrl, type Member, type MemberPhotoSet, type Release } from './data'
import { webUrl, type Entry } from './collection'

export function EyesHeart({ className = '' }: { className?: string }) {
  return <span className={`brand-mark ${className}`} aria-hidden="true"><Heart /><Heart /></span>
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
