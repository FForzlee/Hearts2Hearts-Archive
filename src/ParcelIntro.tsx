import { createContext, useCallback, useContext, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { EyesHeart } from './ui'

const IntroRevealedContext = createContext(true)

export const IntroRevealedProvider = IntroRevealedContext.Provider

export function useIntroRevealed() {
  return useContext(IntroRevealedContext)
}

type ParcelPhase = 'idle' | 'dragging' | 'snapping' | 'opening'

export function ParcelIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<ParcelPhase>('idle')
  const [openStage, setOpenStage] = useState<'sealed' | 'tearing' | 'lid-open' | 'revealing'>('sealed')
  const dialogRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLButtonElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  const progressRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const timersRef = useRef<number[]>([])
  const finishedRef = useRef(false)
  const suppressClickRef = useRef(false)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    trackWidth: number
    maxMove: number
    dragged: boolean
  } | null>(null)

  const setTear = useCallback((value: number) => {
    const clamped = Math.max(0, Math.min(1, value))
    progressRef.current = clamped
    stageRef.current?.style.setProperty('--tear', clamped.toFixed(4))
  }, [])

  const cancelAnimations = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }, [])

  const finishNow = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    cancelAnimations()
    onComplete()
  }, [cancelAnimations, onComplete])

  const animateTear = useCallback((from: number, to: number, durationMs: number, onDone?: () => void) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 3)
      setTear(from + (to - from) * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        rafRef.current = null
        onDone?.()
      }
    }
    rafRef.current = requestAnimationFrame(step)
  }, [setTear])

  const snapBack = useCallback(() => {
    const current = progressRef.current
    if (current <= 0.005) {
      setTear(0)
      setPhase('idle')
      return
    }
    setPhase('snapping')
    animateTear(current, 0, 260, () => {
      setPhase('idle')
    })
  }, [animateTear, setTear])

  const beginOpen = useCallback((startProgress: number) => {
    if (finishedRef.current || phase === 'opening') return
    cancelAnimations()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishNow()
      return
    }
    setPhase('opening')
    setOpenStage('tearing')
    const tearDuration = Math.max(220, Math.round((1 - startProgress) * 420))
    animateTear(startProgress, 1, tearDuration)
    timersRef.current.push(
      window.setTimeout(() => setOpenStage('lid-open'), 340),
      window.setTimeout(() => setOpenStage('revealing'), 880),
      window.setTimeout(() => finishNow(), 1180),
    )
  }, [animateTear, cancelAnimations, finishNow, phase])

  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true })
    return () => cancelAnimations()
  }, [cancelAnimations])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        finishNow()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [finishNow])

  function handleDialogKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (
      document.activeElement === dialogRef.current
      && (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight')
      && (phase === 'idle' || phase === 'snapping')
    ) {
      event.preventDefault()
      beginOpen(0)
      return
    }
    if (event.key !== 'Tab') return
    const strip = stripRef.current
    const skip = skipRef.current
    if (!strip || !skip) return
    if (event.shiftKey && document.activeElement === skip) {
      event.preventDefault()
      strip.focus()
    } else if (!event.shiftKey && document.activeElement === strip) {
      event.preventDefault()
      skip.focus()
    } else if (document.activeElement !== strip && document.activeElement !== skip) {
      event.preventDefault()
      skip.focus()
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (phase === 'opening' || event.button > 0) return
    cancelAnimations()
    const rect = event.currentTarget.getBoundingClientRect()
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      trackWidth: Math.max(140, rect.width * 0.88),
      maxMove: 0,
      dragged: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setPhase('dragging')
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.startX
    const dy = event.clientY - drag.startY
    drag.maxMove = Math.max(drag.maxMove, Math.hypot(dx, dy))
    if (drag.maxMove > 6) drag.dragged = true
    const next = Math.max(0, Math.min(1, dx / drag.trackWidth))
    setTear(next)
    if (next > 0.5) {
      dragRef.current = null
      suppressClickRef.current = true
      window.setTimeout(() => { suppressClickRef.current = false }, 0)
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
      beginOpen(next)
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    suppressClickRef.current = true
    window.setTimeout(() => { suppressClickRef.current = false }, 0)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    if (!drag.dragged || progressRef.current > 0.5) {
      beginOpen(drag.dragged ? progressRef.current : 0)
    } else {
      snapBack()
    }
  }

  function handlePointerCancel(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    dragRef.current = null
    snapBack()
  }

  function handleStripClick() {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    if (phase === 'idle' || phase === 'snapping') {
      beginOpen(0)
    }
  }

  function handleStripKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowRight' && (phase === 'idle' || phase === 'snapping')) {
      event.preventDefault()
      beginOpen(0)
    }
  }

  return (
    <div
      ref={dialogRef}
      className="parcel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="拆开 Hearts2Hearts 包裹"
      tabIndex={-1}
      data-phase={phase}
      data-open-stage={openStage}
      onKeyDown={handleDialogKeyDown}
    >
      <button
        ref={skipRef}
        type="button"
        className="button secondary parcel-skip"
        onClick={finishNow}
      >
        跳过
      </button>

      <div ref={stageRef} className="parcel-stage" style={{ '--tear': '0' } as React.CSSProperties}>
        <div className="parcel-shadow" aria-hidden="true" />
        <div className="parcel-box">
          <div className="parcel-tray" aria-hidden="true">
            <div className="parcel-interior">
              <div className="parcel-liner-tissue" />
              <div className="parcel-liner-stamp">
                <EyesHeart />
                <span>FROM HEART TO HEART</span>
              </div>
            </div>
            <div className="parcel-front-edge" />
          </div>

          <div className="parcel-lid">
            <div className="parcel-lid-underside" aria-hidden="true" />
            <div className="parcel-lid-surface" aria-hidden="true">
              <div className="parcel-crease parcel-crease-top" />
              <div className="parcel-crease parcel-crease-side" />
              <div className="parcel-imprint">
                <EyesHeart />
                <span className="parcel-wordmark">Hearts<span>2</span>Hearts</span>
              </div>
            </div>

            <div className="parcel-strip-zone">
              <div className="parcel-tear-track" aria-hidden="true" />
              <button
                ref={stripRef}
                type="button"
                className="parcel-strip-hit"
                aria-label="向右拉开封条，或点击拆开包裹"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onClick={handleStripClick}
                onKeyDown={handleStripKeyDown}
              >
                <span className="parcel-strip-attached" aria-hidden="true">
                  <span className="parcel-strip-label">向右拉开封条</span>
                </span>
                <span className="parcel-peel-flap" aria-hidden="true">
                  <span className="parcel-tab-curl" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
