import { useEffect, useRef, useState, type RefObject } from 'react'
import { memberPhotoSets, memberPhotoVariant, resolveMediaUrl, type MemberId, type MemberPhotoSet } from './data'

const photoSetStorageKey = 'hearts2hearts-member-photo-set'
const memberPhotoFadeMs = 240

export type MemberPhotoSwap = {
  previousSet: MemberPhotoSet['id']
  readySources: ReadonlySet<string>
}

function readSavedPhotoSet(): MemberPhotoSet['id'] {
  try {
    const saved = localStorage.getItem(photoSetStorageKey)
    if (memberPhotoSets.some((item) => item.id === saved)) return saved as MemberPhotoSet['id']
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return 'official'
}

function preloadAndDecode(src: string): Promise<{ src: string; ok: boolean }> {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => undefined).finally(() => resolve({ src, ok: true }))
      } else {
        resolve({ src, ok: true })
      }
    }
    img.onerror = () => resolve({ src, ok: false })
    img.src = resolveMediaUrl(src)
  })
}

function isPhotoVisible(photo: HTMLElement | null | undefined) {
  if (!photo) return false
  const rect = photo.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight
}

function visibleGridMembers(container: HTMLElement | null): readonly MemberId[] {
  const cards = container?.querySelectorAll<HTMLElement>('[data-member-id]') ?? []
  const visible: MemberId[] = []
  for (const card of cards) {
    if (isPhotoVisible(card.querySelector<HTMLElement>('.member-photo'))) {
      const id = card.dataset.memberId as MemberId | undefined
      if (id) visible.push(id)
    }
  }
  return visible
}

/**
 * Coordinates member photo era switching so the UI gives immediate feedback,
 * keeps current images visible while decoding visible target WebPs, and only
 * applies the latest selection when consecutive clicks happen.
 */
export function useCoordinatedPhotoSet(
  options: (
    | { variant: 'card'; gridRef: RefObject<HTMLDivElement | null> }
    | { variant: 'detail'; memberId: MemberId; photoRef: RefObject<HTMLDivElement | null> }
  ) & { ignoreSaved?: boolean },
) {
  const [requestedSet, setRequestedSet] = useState<MemberPhotoSet['id']>(() =>
    options.ignoreSaved ? 'official' : readSavedPhotoSet(),
  )
  const [displaySet, setDisplaySet] = useState(requestedSet)
  const [failedSrcs, setFailedSrcs] = useState<ReadonlySet<string>>(() => new Set())
  const [swap, setSwap] = useState<MemberPhotoSwap | null>(null)
  const requestIdRef = useRef(0)

  function selectPhotoSet(next: MemberPhotoSet['id']) {
    if (next === requestedSet) return
    requestIdRef.current += 1
    setRequestedSet(next)
    if (!options.ignoreSaved) {
      try { localStorage.setItem(photoSetStorageKey, next) } catch { /* Preference stays active in this tab. */ }
    }
  }

  const gridRef = options.variant === 'card' ? options.gridRef : undefined
  const detailMemberId = options.variant === 'detail' ? options.memberId : undefined
  const detailPhotoRef = options.variant === 'detail' ? options.photoRef : undefined

  useEffect(() => {
    if (requestedSet === displaySet) return
    const currentRequestId = ++requestIdRef.current
    let cancelled = false

    const targetIds = detailMemberId ? [detailMemberId] : visibleGridMembers(gridRef?.current ?? null)

    const urls = targetIds.map((id) => memberPhotoVariant(id, requestedSet, options.variant))

    void Promise.all(urls.map(preloadAndDecode)).then((results) => {
      if (cancelled || requestIdRef.current !== currentRequestId) return
      setFailedSrcs((prev) => {
        const next = new Set(prev)
        for (const item of results) {
          if (item.ok) next.delete(item.src)
          else next.add(item.src)
        }
        return next
      })
      const visibleIds = detailMemberId && isPhotoVisible(detailPhotoRef?.current)
        ? [detailMemberId]
        : visibleGridMembers(gridRef?.current ?? null)
      const visibleSources = new Set(visibleIds.map((id) => memberPhotoVariant(id, requestedSet, options.variant)))
      const readySources = new Set(results.filter(({ src, ok }) => ok && visibleSources.has(src)).map(({ src }) => src))
      setSwap(readySources.size && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? { previousSet: displaySet, readySources }
        : null)
      setDisplaySet(requestedSet)
    })

    return () => {
      cancelled = true
    }
  }, [requestedSet, displaySet, options.variant, detailMemberId, detailPhotoRef, gridRef])

  useEffect(() => {
    if (!swap) return
    const timer = window.setTimeout(() => setSwap(null), memberPhotoFadeMs + 50)
    return () => window.clearTimeout(timer)
  }, [swap])

  return {
    requestedSet,
    displaySet,
    isLoading: requestedSet !== displaySet,
    failedSrcs,
    swap,
    selectPhotoSet,
  }
}
