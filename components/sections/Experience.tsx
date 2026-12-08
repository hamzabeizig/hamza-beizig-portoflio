'use client'

import { useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'
import { experience, countryFlags } from '@/data/profile'
import type { Experience as Exp } from '@/data/profile'
import { AccentHeading } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'
import { cn } from '@/lib/utils'

const VISIBLE = 4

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

function Entry({ e, last }: { e: Exp; last: boolean }) {
  const [open, setOpen] = useState(false)
  const hidden = e.bullets.length - VISIBLE
  const bullets = open ? e.bullets : e.bullets.slice(0, VISIBLE)

  return (
    <li className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 sm:gap-x-6 min-[961px]:grid-cols-[200px_40px_minmax(0,1fr)]">
      {/* Date column (desktop) */}
      <div className="hidden pt-6 text-right min-[961px]:block">
        <p className={cn('text-[22px] font-semibold tracking-tight', e.current ? 'text-white' : 'text-[#c9cfdc]')}>
          {yearLabel(e)}
        </p>
        <p className="mt-1 font-mono text-[11.5px] uppercase tracking-wider text-[var(--on-ink-dim)]">{e.period}</p>
        <p className="mt-1 text-[12.5px] text-[var(--on-ink-muted)]">{duration(e.start, e.end)}</p>
      </div>

      {/* Rail */}
      <div className="relative flex justify-center">
        <span
          aria-hidden
          className={cn('absolute top-0 w-px', last ? 'h-8' : 'bottom-0')}
          style={{
            background: e.current
              ? 'linear-gradient(180deg, var(--mint), rgba(47,107,255,0.6))'
              : 'rgba(255,255,255,0.12)',
          }}
        />
        <span
          aria-hidden
          className={cn(
            'relative z-10 mt-7 grid h-[18px] w-[18px] place-items-center rounded-full border-2',
            e.current ? 'pulse-dot border-[var(--mint)] bg-[var(--ink)]' : 'border-[#3a4257] bg-[var(--ink)]',
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', e.current ? 'bg-[var(--mint)]' : 'bg-[#8a93a8]')} />
        </span>
      </div>

      {/* Card */}
      <Reveal className="pb-6 sm:pb-8">
        {/* Date (mobile) */}
        <p className="mb-2 pt-5 font-mono text-[11.5px] uppercase tracking-wider text-[var(--on-ink-dim)] min-[961px]:hidden">
          {e.period} · {duration(e.start, e.end)}
        </p>
        <article
          className={cn(
            'rounded-[22px] border p-5 transition-colors sm:p-7',
            e.current
              ? 'border-transparent bg-white text-[var(--text)]'
              : 'border-white/10 bg-white/[0.03] text-white hover:border-white/20 hover:bg-white/[0.05]',
          )}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="flex flex-wrap items-center gap-2 text-[21px] font-semibold tracking-tight">
                {e.company}
                {e.current && (
                  <span className="rounded-full bg-[var(--mint-soft)] px-2.5 py-0.5 text-[11.5px] font-medium text-[#0f7a52]">
                    Current
                  </span>
                )}
                {e.kind && (
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11.5px] font-medium text-[#c9cfdc]">
                    {e.kind}
                  </span>
                )}
              </h3>
              <p className={cn('mt-0.5 text-[15px]', e.current ? 'text-[var(--muted)]' : 'text-[var(--on-ink-muted)]')}>
                {e.title}
              </p>
            </div>
            <p
              className={cn(
                'flex items-center gap-1.5 text-[13px]',
                e.current ? 'text-[var(--muted)]' : 'text-[var(--on-ink-muted)]',
              )}
            >
              <MapPin size={13} /> {e.location} <span aria-hidden>{countryFlags[e.country]}</span>
            </p>
          </div>

          <p
            className={cn(
              'mt-4 rounded-xl px-3.5 py-2.5 text-[14px] font-medium',
              e.current ? 'bg-[var(--blue-soft)] text-[#1d3a8a]' : 'bg-white/[0.05] text-[#a9c0ff]',
            )}
          >
            {e.clientCountries.map((c) => countryFlags[c]).join(' ')} {e.client}
          </p>

          <ul className="mt-4 space-y-2">
            {bullets.map((b) => (
              <li
                key={b}
                className={cn(
                  'relative pl-4 text-[14.5px] leading-relaxed',
                  e.current ? 'text-[#2a3142]' : 'text-[#c4cad8]',
                )}
              >
                <span
                  aria-hidden
                  className={cn('absolute left-0 top-[0.62em] h-1.5 w-1.5 rounded-full', e.current ? 'bg-[var(--blue)]' : 'bg-[#5b6478]')}
                />
                {b}
              </li>
            ))}
          </ul>

          {hidden > 0 && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className={cn(
                'mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold',
                e.current ? 'text-[#2459e0]' : 'text-[#a9c0ff]',
              )}
            >
              {open ? 'Show less' : `Show ${hidden} more`}
              <ChevronDown size={15} className={cn('transition-transform', open && 'rotate-180')} />
            </button>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {e.env.map((t) => (
              <span
                key={t}
                className={cn(
                  'rounded-full px-2.5 py-1 text-[12px] font-medium',
                  e.current ? 'bg-[var(--page)] text-[#3c4560]' : 'border border-white/10 text-[#c9cfdc]',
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
  return (
    <section id="experience" className="on-ink relative isolate w-full overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[var(--ink)]">
        <div className="halo" style={{ top: -100, left: '15%', width: 380, height: 380, background: 'var(--blue)', opacity: 0.25 }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">Experience</p>
            <AccentHeading text="Four years, *four countries.*" className="h2 text-white" />
          </div>
          <p className="max-w-[380px] text-[15.5px] leading-relaxed text-[var(--on-ink-muted)]">
            From internships in Tunisia and Luxembourg to building a French SaaS end-to-end.
          </p>
        </Reveal>

        <ol className="mt-14">
          {experience.map((e, i) => (
            <Entry key={e.id} e={e} last={i === experience.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  )
}
