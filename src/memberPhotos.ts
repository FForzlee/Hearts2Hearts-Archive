import { useEffect, useRef, useState, type RefObject } from 'react'
import { memberPhotoSets, memberPhotoVariant, members, resolveMediaUrl, type MemberId, type MemberPhotoSet } from './data'

const photoSetStorageKey = 'hearts2hearts-member-photo-set'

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

function visibleGridMembers(container: HTMLElement | null): readonly MemberId[] {
  if (!container) return members.map((member) => member.id)
  const cards = container.querySelectorAll<HTMLElement>('[data-member-id]')
  if (cards.length === 0) return members.map((member) => member.id)
  const height = window.innerHeight || document.documentElement.clientHeight
  const visible: MemberId[] = []
  for (const card of cards) {
    const rect = card.getBoundingClientRect()
    if (rect.bottom > 0 && rect.top < height) {
      const id = card.dataset.memberId as MemberId | undefined
      if (id) visible.push(id)
    }
  }
  return visible.length > 0 ? visible : members.map((member) => member.id)
}

/**
 * Coordinates member photo era switching so the UI gives immediate feedback,
 * keeps current images visible while decoding visible target WebPs, and only
 * applies the latest selection when consecutive clicks happen.
 */
export function useCoordinatedPhotoSet(options: { variant: 'card'; gridRef: RefObject<HTMLDivElement | null> } | { variant: 'detail'; memberId: MemberId }) {
  const initial = readSavedPhotoSet()
  const [requestedSet, setRequestedSet] = useState<MemberPhotoSet['id']>(initial)
  const [displaySet, setDisplaySet] = useState<MemberPhotoSet['id']>(initial)
  const [failedSrcs, setFailedSrcs] = useState<ReadonlySet<string>>(() => new Set())
  const requestIdRef = useRef(0)

  function selectPhotoSet(next: MemberPhotoSet['id']) {
    setRequestedSet(next)
    try { localStorage.setItem(photoSetStorageKey, next) } catch { /* Preference stays active in this tab. */ }
    if (next === displaySet) {
      requestIdRef.current += 1
    }
  }

  const gridRef = options.variant === 'card' ? options.gridRef : undefined
  const detailMemberId = options.variant === 'detail' ? options.memberId : undefined

  useEffect(() => {
    if (requestedSet === displaySet) return
    const currentRequestId = ++requestIdRef.current
    let cancelled = false

    const targetIds: readonly MemberId[] = detailMemberId
      ? [detailMemberId]
      : visibleGridMembers(gridRef?.current ?? null)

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
      setDisplaySet(requestedSet)
    })

    return () => {
      cancelled = true
    }
  }, [requestedSet, displaySet, options.variant, detailMemberId, gridRef])

  return {
    requestedSet,
    displaySet,
    isLoading: requestedSet !== displaySet,
    failedSrcs,
    selectPhotoSet,
  }
}
