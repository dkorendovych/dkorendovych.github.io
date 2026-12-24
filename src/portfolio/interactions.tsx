import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
import { appearance, circuitPoints, slides } from './media-data'
import { useActiveBreakpoint } from './breakpoint'

const motionQuery = '(prefers-reduced-motion: reduce)'
const subscribe = (callback: () => void) => {
  const query = window.matchMedia(motionQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}
const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(motionQuery).matches, () => true)

export function SiteVideo({ src, poster, label, crop }: {
  src: string
  poster: string
  label: string
  crop?: [number, number, number, number]
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => setPlaying(false))
      else video.pause()
    })
    observer.observe(video.parentElement!)
    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [reduced, src])
  const [x, y, width, height] = crop ?? [0, 0, 1, 1]
  return <span className="pointer-events-none absolute inset-0 block overflow-hidden rounded-[inherit]">
    <img src={poster} alt={label} className="absolute inset-0 size-full object-cover" />
    {!reduced && <video ref={ref} aria-hidden="true" muted loop playsInline preload="none" src={src}
      onPlaying={() => setPlaying(true)} onError={() => setPlaying(false)}
      className={`absolute max-w-none ${crop ? 'object-fill' : 'object-cover'}`}
      style={{ left: `${-x / width * 100}%`, top: `${-y / height * 100}%`, width: `${100 / width}%`, height: `${100 / height}%`, visibility: playing ? 'visible' : 'hidden' }} />}
  </span>
}

export function useAppearance(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()
  const { width } = useActiveBreakpoint()
  useEffect(() => {
    if (!root.current || reduced) return
    const animations: Animation[] = []
    const animate = (node: HTMLElement) => {
      const style = appearance[node.dataset.nodeId!]
      const transform = getComputedStyle(node).transform
      const existing = transform === 'none' ? '' : ` ${transform}`
      animations.push(node.animate([
        { opacity: style.opacity, transform: `translate(${style.x}px, ${style.y}px)${existing}` },
        { opacity: 1, transform },
      ], { duration: style.duration, delay: style.delay, easing: style.easing ? `cubic-bezier(${style.easing.join(',')})` : 'ease-out' }))
    }
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) {
        observer.unobserve(target)
        animate(target as HTMLElement)
      }
    })
    for (const node of root.current.querySelectorAll<HTMLElement>('[data-node-id]')) {
      const style = appearance[node.dataset.nodeId!]
      if (style?.onLoad) animate(node)
      else if (style) observer.observe(node)
    }
    return () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
    }
  }, [reduced, root, width])
}

export function scrollToNode(id: string) {
  const target = document.querySelector<HTMLElement>(`[data-node-id="${id}"]`)
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: window.matchMedia(motionQuery).matches ? 'instant' : 'smooth' })
}

const words = ['Charts', 'Tables', 'Diagrams', 'Forms', 'Dashboards', 'Legacy Tools']
function CheckBadge() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[18px] shrink-0 overflow-visible"><circle cx="12" cy="12" r="10.5" fill="#242424" /><path d="M7.4 12.2L10.5 15.3L16.6 8.8" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}
export function Charts() {
  const [state, setState] = useState<{ index: number; exiting: boolean; tick: number }>({ index: 0, exiting: false, tick: 0 })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    let swapTimer = 0
    const timer = window.setInterval(() => {
      setState(s => ({ ...s, exiting: true }))
      window.clearTimeout(swapTimer)
      swapTimer = window.setTimeout(() => {
        setState(s => ({ index: (s.index + 1) % words.length, exiting: false, tick: s.tick + 1 }))
      }, 450)
    }, 2800)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(swapTimer)
    }
  }, [reduced])
  return <span className="font-montserrat inline-flex items-center text-[18px] leading-[1.5] font-bold whitespace-nowrap">
    <span
      key={reduced ? 'static' : `${state.exiting ? 'out' : 'in'}-${state.tick}`}
      className={`inline-flex items-center gap-2 will-change-[transform,opacity] ${
        reduced ? '' : state.exiting ? 'motion-safe:animate-word-out' : 'motion-safe:animate-word'
      }`}
    >
      {words[state.index]} <CheckBadge />
    </span>
  </span>
}

export function Circuit() {
  const [cycle, setCycle] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setCycle(i => i + 1), 3400)
    return () => window.clearInterval(timer)
  }, [reduced])
  if (reduced) return null
  return <svg aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto size-full max-w-[360px] overflow-visible" viewBox="0 0 1200 1000">
    {[0, 1, 2].map(i => {
      const [cx, cy] = circuitPoints[(cycle * 11 + i * 23) % circuitPoints.length]
      return <g key={`${cycle}-${i}`} className="animate-circuit" style={{ animationDelay: `${i * 300}ms` }}>
        <circle cx={cx} cy={cy} r="24" fill="#3a63ec" opacity=".4" />
        <circle cx={cx} cy={cy} r="11" fill="#2563eb" />
      </g>
    })}
  </svg>
}

export function Metric({ value, from = 0, suffix = '' }: { value: number; from?: number; suffix?: string }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const node = ref.current
    if (reduced || !node) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function tick(now: number) {
        const t = Math.min(1, (now - start) / 2000)
        setShown(Math.round(from + (value - from) * (1 - (1 - t) ** 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: .5 })
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [from, reduced, value])
  return <span ref={ref} className="font-inter text-[24px] leading-[22px] font-bold whitespace-nowrap text-white" aria-label={`${value}${suffix}`}>{reduced ? value : shown}{suffix}</span>
}

const roundButton = 'grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[22px] text-gray-800 shadow-md hover:bg-gray-100'

export function Carousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()
  const move = (step: number) => setIndex(i => (i + step + slides.length) % slides.length)
  useEffect(() => {
    if (!playing || hovered || focused || reduced) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 3000)
    return () => window.clearInterval(timer)
  }, [playing, hovered, focused, reduced])
  const slide = slides[index]
  return <section aria-label="Design system examples" aria-roledescription="carousel" className="mx-auto w-full max-w-[1100px]"
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
    onKeyDown={e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1) } }}>
    <div className="relative flex aspect-[16/10] min-h-48 items-center justify-center overflow-hidden bg-white px-10 py-4 shadow-xl sm:px-20">
      <img key={slide.src} src={slide.src} alt={slide.title} className="max-h-full max-w-full object-contain motion-safe:animate-word" />
      <button type="button" className={`${roundButton} absolute left-1 top-1/2 -translate-y-1/2 sm:left-4`} aria-label="Previous slide" onClick={() => move(-1)}>‹</button>
      <button type="button" className={`${roundButton} absolute right-1 top-1/2 -translate-y-1/2 sm:right-4`} aria-label="Next slide" onClick={() => move(1)}>›</button>
      {!reduced && <button type="button" className={`${roundButton} absolute right-2 bottom-2 text-[16px]`} aria-label={playing ? 'Pause autoplay' : 'Resume autoplay'} onClick={() => setPlaying(p => !p)}>{playing ? 'Ⅱ' : '▶'}</button>}
    </div>
    <div className="mt-2 flex flex-wrap justify-center">
      {slides.map(({ title }, i) => <button key={title} type="button" aria-label={`Slide ${i + 1}: ${title}`} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} className="grid size-11 cursor-pointer place-items-center"><span className={`h-2 rounded-full ${i === index ? 'w-6 bg-blue-700' : 'w-2 bg-slate-400'}`} /></button>)}
    </div>
  </section>
}

export function CardCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!finePointer.matches) return

    let lastX = -1000
    let lastY = -1000

    const updatePosition = (x: number, y: number) => {
      lastX = x
      lastY = y
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      }
    }

    const syncVisibility = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null
      setVisible(Boolean(el?.closest('[data-case-card="true"]')))
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        setVisible(false)
        return
      }
      updatePosition(e.clientX, e.clientY)
      syncVisibility(e.target)
    }

    const onPointerLeave = () => {
      setVisible(false)
    }

    const onScroll = () => {
      if (lastX < 0 || lastY < 0) return
      syncVisibility(document.elementFromPoint(lastX, lastY))
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('blur', onPointerLeave)

    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('blur', onPointerLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 will-change-transform"
      style={{ transform: 'translate3d(-1000px, -1000px, 0) translate(-50%, -50%)' }}
    >
      <div
        className={`inline-flex items-center gap-[10px] rounded-full bg-[#1f1f1f] px-[22px] py-[11px] font-['Montserrat:Medium',sans-serif] text-[15px] leading-none font-medium tracking-[0.01em] text-white shadow-[0_4px_16px_rgba(0,0,0,0.22)] transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none ${
          visible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        <span>Show</span>
        <svg
          width="8"
          height="13"
          viewBox="0 0 8 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path
            d="M1.25 1.25L6.5 6.5L1.25 11.75"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}
