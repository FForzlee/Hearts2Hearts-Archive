import { useLayoutEffect, useRef, type RefObject } from 'react'

export function useRevealOnView(container: RefObject<HTMLElement | null>, revision?: string) {
  const seen = useRef(new Set<string>())

  useLayoutEffect(() => {
    const root = container.current
    if (!root || typeof IntersectionObserver === 'undefined') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting && target instanceof HTMLElement) reveal(target, !preference.matches)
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
  }, [container, revision])
}
