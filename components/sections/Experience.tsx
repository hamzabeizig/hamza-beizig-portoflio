'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MapPin } from 'lucide-react'
import { experience, countryFlags } from '@/data/profile'
import type { Experience as Exp } from '@/data/profile'
import { AccentHeading } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'
import { cn } from '@/lib/utils'

const DESKTOP = '(min-width: 961px)'
const MOBILE_X = 22 // x of the road on phones / tablets

function duration(start: string, end: string | null) {
  const [sy, sm] = start.split('-').map(Number)
  const now = new Date()
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const months = (ey - sy) * 12 + (em - sm) + 1
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y ? `${y} yr${y > 1 ? 's' : ''}` : '', m ? `${m} mo${m > 1 ? 's' : ''}` : ''].filter(Boolean).join(' ')
}

function yearLabel(e: Exp) {
  const s = e.start.slice(0, 4)
  const end = e.end ? e.end.slice(0, 4) : 'Now'
  return s === end ? s : `${s} — ${end}`
}

type Pin = { x: number; y: number }
type Road = { d: string; pins: Pin[]; w: number; h: number }

/** Serpentine on desktop: one straight run per row, a U-turn between rows on alternating sides. */
function desktopRoad(pins: Pin[], w: number): string {
  if (!pins.length) return ''
  const out = 120 // how far the road runs past the content edges
  const bulge = 28 // how far a U-turn may reach past the content edge
  let d = `M ${-out} ${pins[0].y}`
  for (let i = 0; i < pins.length - 1; i++) {
    const r = (pins[i + 1].y - pins[i].y) / 2
    const right = i % 2 === 0
    const x = right ? w + bulge - r : -bulge + r
    d += ` H ${x} A ${r} ${r} 0 0 ${right ? 1 : 0} ${x} ${pins[i + 1].y}`
  }
  const lastRight = (pins.length - 1) % 2 === 0
  return d + ` H ${lastRight ? w + out : -out}`
}

/** Gentle vertical wave on phones / tablets. */
function mobileRoad(h: number): string {
  const step = 110
  let d = `M ${MOBILE_X} 0`
  for (let y = 0, i = 0; y < h; y += step, i++) {
    const dx = i % 2 === 0 ? 7 : -7
    d += ` Q ${MOBILE_X + dx} ${y + step / 2} ${MOBILE_X} ${Math.min(y + step, h)}`
  }
  return d
}

function Stop({
  e,
  index,
  anchorRef,
  roadRef,
}: {
  e: Exp
  index: number
  anchorRef: (el: HTMLElement | null) => void
  roadRef: (el: HTMLElement | null) => void
}) {
  const cardFirst = index % 2 === 0 // desktop: card left on even rows
  const dark = !e.current

  return (
    <li
      className={cn(
        'relative pl-12 min-[961px]:grid min-[961px]:items-center min-[961px]:pl-0',
        cardFirst
          ? 'min-[961px]:grid-cols-[minmax(0,1.35fr)_64px_minmax(0,1fr)]'
          : 'min-[961px]:grid-cols-[minmax(0,1fr)_64px_minmax(0,1.35fr)]',
      )}
    >
      {/* Milestone: year, dates, stack */}
      <div
        className={cn(
          'mb-3 min-[961px]:mb-0',
          cardFirst ? 'min-[961px]:order-3 min-[961px]:text-left' : 'min-[961px]:order-1 min-[961px]:text-right',
        )}
      >
        <p
          className={cn(
            'text-[24px] font-semibold leading-tight tracking-tight min-[961px]:text-[34px]',
            e.current ? 'text-white' : 'text-[#d7dceb]',
          )}
        >
          {yearLabel(e)}
        </p>
        <p className="mt-1 font-mono text-[11.5px] uppercase tracking-wider text-[var(--on-ink-dim)]">
          {e.period} · {duration(e.start, e.end)}
        </p>
        {/* The road runs through this gap on desktop */}
        <div ref={roadRef} aria-hidden className="hidden h-[52px] min-[961px]:block" />
        <div
          className={cn(
            'hidden flex-wrap gap-1.5 min-[961px]:flex',
            cardFirst ? 'justify-start' : 'justify-end',
          )}
        >
          {e.env.slice(0, 6).map((t) => (
            <span key={t} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[12px] font-medium text-[#c9cfdc]">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Spacer column: the pin sits on the road here */}
      <div ref={anchorRef} aria-hidden className="absolute left-[22px] top-3 h-0 w-0 min-[961px]:static min-[961px]:order-2 min-[961px]:h-px min-[961px]:w-full" />

      {/* Card */}
      <Reveal className={cardFirst ? 'min-[961px]:order-1' : 'min-[961px]:order-3'}>
        <article
          className={cn(
            'rounded-[22px] border p-5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.7)] sm:p-6',
            dark ? 'border-white/10 bg-[#121725] text-white' : 'border-transparent bg-white text-[var(--text)]',
          )}
        >
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
            <h3 className="flex flex-wrap items-center gap-2 text-[20px] font-semibold tracking-tight">
              {e.company}
              {e.current && (
                <span className="rounded-full bg-[var(--mint-soft)] px-2.5 py-0.5 text-[11.5px] font-medium text-[#0f7a52]">
                  Current
                </span>
              )}
              {e.kind && (
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#c9cfdc]">{e.kind}</span>
              )}
            </h3>
            <p className={cn('flex items-center gap-1.5 text-[13px]', dark ? 'text-[var(--on-ink-muted)]' : 'text-[var(--muted)]')}>
              <MapPin size={13} /> {e.location} <span aria-hidden>{countryFlags[e.country]}</span>
            </p>
          </div>
          <p className={cn('text-[14.5px]', dark ? 'text-[var(--on-ink-muted)]' : 'text-[var(--muted)]')}>{e.title}</p>

          <p
            className={cn(
              'mt-3 rounded-xl px-3 py-2 text-[13.5px] font-medium',
              dark ? 'bg-white/[0.05] text-[#a9c0ff]' : 'bg-[var(--blue-soft)] text-[#1d3a8a]',
            )}
          >
            {e.clientCountries.map((c) => countryFlags[c]).join(' ')} {e.client}
          </p>

          <ul className="mt-3 space-y-1.5">
            {e.highlights.map((h) => (
              <li key={h} className={cn('relative pl-4 text-[14px] leading-snug', dark ? 'text-[#c4cad8]' : 'text-[#2a3142]')}>
                <span
                  aria-hidden
                  className={cn('absolute left-0 top-[0.5em] h-1.5 w-1.5 rounded-full', dark ? 'bg-[#5b6478]' : 'bg-[var(--blue)]')}
                />
                {h}
              </li>
            ))}
          </ul>

          {/* Stack moves into the card on phones / tablets */}
          <div className="mt-4 flex flex-wrap gap-1.5 min-[961px]:hidden">
            {e.env.slice(0, 5).map((t) => (
              <span
                key={t}
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[12px] font-medium',
                  dark ? 'border border-white/10 text-[#c9cfdc]' : 'bg-[var(--page)] text-[#3c4560]',
                )}
              >
                {t}
              </span>
            ))}
          </div>
        </article>
      </Reveal>
    </li>
  )
}

export default function Experience() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<SVGPathElement>(null)
  const anchors = useRef<(HTMLElement | null)[]>([])
  const gaps = useRef<(HTMLElement | null)[]>([])
  const [road, setRoad] = useState<Road | null>(null)
  const [desktop, setDesktop] = useState(false)

  const measure = useCallback(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const box = wrap.getBoundingClientRect()
    const desktop = window.matchMedia(DESKTOP).matches
    const pins = anchors.current.map((el, i) => {
      const r = el!.getBoundingClientRect()
      const g = desktop ? gaps.current[i]!.getBoundingClientRect() : r
      return { x: desktop ? r.left - box.left + r.width / 2 : MOBILE_X, y: g.top - box.top + g.height / 2 }
    })
    const d = desktop ? desktopRoad(pins, box.width) : mobileRoad(box.height)
    setDesktop(desktop)
    setRoad({ d, pins, w: box.width, h: box.height })
  }, [])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (wrapRef.current) ro.observe(wrapRef.current)
    return () => ro.disconnect()
  }, [measure])

  // The coloured line draws itself along the road as the section scrolls by
  useEffect(() => {
    const path = progressRef.current
    const wrap = wrapRef.current
    if (!path || !wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDashoffset = '0'
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = wrap.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height))
      path.style.strokeDashoffset = String(1 - p)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [road])

  return (
    <section id="experience" className="on-ink relative isolate w-full overflow-hidden py-24 sm:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[var(--ink)]">
        <div className="halo" style={{ top: -100, left: '15%', width: 380, height: 380, background: 'var(--blue)', opacity: 0.25 }} />
        <div className="halo" style={{ bottom: -120, right: '-5%', width: 420, height: 420, background: 'var(--violet)', opacity: 0.18 }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">Experience</p>
            <AccentHeading text="Four years, *four countries.*" className="h2 text-white" />
          </div>
          <p className="max-w-[380px] text-[15.5px] leading-relaxed text-[var(--on-ink-muted)]">
            One road, five stops — from an internship in Monastir to building a French SaaS end-to-end.
          </p>
        </Reveal>

        <div ref={wrapRef} className="relative mt-12 min-[961px]:mt-16">
          {road && (
            <svg
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 overflow-visible"
              width={road.w}
              height={road.h}
            >
              <defs>
                <linearGradient id="road-grad" x1="0" y1="0" x2="0" y2={road.h} gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#22c58b" />
                  <stop offset="0.35" stopColor="#2f6bff" />
                  <stop offset="1" stopColor="#7c5cff" />
                </linearGradient>
              </defs>
              <path d={road.d} fill="none" stroke="#161c2b" strokeWidth={desktop ? 40 : 18} strokeLinecap="round" />
              <path
                d={road.d}
                fill="none"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth={1.5}
                strokeDasharray="10 14"
                className="hidden min-[961px]:block"
              />
              <path
                ref={progressRef}
                d={road.d}
                fill="none"
                stroke="url(#road-grad)"
                strokeWidth={3.5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1}
              />
              {road.pins.map((p, i) => (
                <g key={i}>
                  {i === 0 && <circle cx={p.x} cy={p.y} r={18} fill="rgba(34,197,139,0.18)" />}
                  <circle cx={p.x} cy={p.y} r={10} fill="#0b0e16" stroke={i === 0 ? '#22c58b' : '#8fb0ff'} strokeWidth={3} />
                </g>
              ))}
            </svg>
          )}

          <ol className="relative flex flex-col gap-8 min-[961px]:gap-7">
            {experience.map((e, i) => (
              <Stop
                key={e.id}
                e={e}
                index={i}
                anchorRef={(el) => {
                  anchors.current[i] = el
                }}
                roadRef={(el) => {
                  gaps.current[i] = el
                }}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
