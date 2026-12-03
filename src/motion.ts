import { useLayoutEffect, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { useIntroRevealed } from './ParcelIntro'

type PointerFoilOptions = {
  maxX?: number
  maxY?: number
}

let reducedMotionQuery: MediaQueryList | null = null

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  reducedMotionQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)')
  return reducedMotionQuery.matches
}

export function reflectPointerFoil(
  event: ReactPointerEvent<HTMLElement>,
  target: HTMLElement,
  boundsElement: HTMLElement | null = target.parentElement,
  { maxX = 12, maxY = 14 }: PointerFoilOptions = {},
) {
  if (event.pointerType !== 'mouse' || prefersReducedMotion()) return
  const rect = boundsElement?.getBoundingClientRect()
  if (!rect?.width || !rect.height) return
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
  target.style.setProperty('--foil-x', `${x * 100}%`)
  target.style.setProperty('--foil-y', `${y * 100}%`)
  target.style.setProperty('--tilt-x', `${(0.5 - y) * maxX}deg`)
  target.style.setProperty('--tilt-y', `${(x - 0.5) * maxY}deg`)
  target.dataset.tilting = ''
}

export function clearPointerFoil(target: HTMLElement | null) {
  if (!target) return
  delete target.dataset.tilting
}

export function useRevealOnView(container: RefObject<HTMLElement | null>, revision?: string) {
  const seen = useRef(new Set<string>())
  const revealed = useIntroRevealed()

  useLayoutEffect(() => {
    const root = container.current
    if (!revealed || !root || typeof IntersectionObserver === 'undefined') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver((entries) => {
      let batchOrder = 0
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target instanceof HTMLElement) {
          const id = target.dataset.revealId
          if (id && !seen.current.has(id) && !preference.matches) {
            target.style.setProperty('--reveal-order', String(Math.min(batchOrder++, 7)))
          }
          reveal(target, !preference.matches)
        }
      }
    }, { threshold: 0.12 })

    function reveal(item: HTMLElement, animate: boolean) {
      const id = item.dataset.revealId
      if (!id) return
      item.dataset.reveal = animate && !seen.current.has(id) ? 'playing' : 'shown'
      seen.current.add(id)
      observer.unobserve(item)
    }

    function showFocused(event: FocusEvent) {
      const item = (event.target as HTMLElement).closest<HTMLElement>('[data-reveal-id]')
      if (item) reveal(item, false)
    }

    function finishReveal(event: AnimationEvent) {
      if (event.animationName !== 'sweep-foil' && event.animationName !== 'draw-timeline-segment') return
      const item = (event.target as HTMLElement).closest<HTMLElement>('[data-reveal-id]')
      if (item) reveal(item, false)
    }

    function reduceMotion() {
      if (!preference.matches) return
      for (const item of root?.querySelectorAll<HTMLElement>('[data-reveal="playing"]') ?? []) reveal(item, false)
    }

    for (const item of root.querySelectorAll<HTMLElement>('[data-reveal-id]')) {
      if (seen.current.has(item.dataset.revealId ?? '')) item.dataset.reveal = 'shown'
      else observer.observe(item)
    }
    root.addEventListener('focusin', showFocused)
    root.addEventListener('animationend', finishReveal)
    preference.addEventListener('change', reduceMotion)
    return () => {
      observer.disconnect()
      root.removeEventListener('focusin', showFocused)
      root.removeEventListener('animationend', finishReveal)
      preference.removeEventListener('change', reduceMotion)
    }
  }, [container, revision, revealed])
}
