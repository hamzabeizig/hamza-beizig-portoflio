import { Server, LayoutPanelTop, ShieldCheck, Sparkles } from 'lucide-react'
import { expertise, additionalSkills } from '@/data/profile'
import { AccentHeading } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'
import { cn } from '@/lib/utils'

const icons = [Server, LayoutPanelTop, ShieldCheck, Sparkles]

export default function Expertise() {
  return (
    <section id="expertise" className="mx-auto w-full max-w-[1200px] px-6 py-24 sm:py-32">
      <Reveal className="grid items-end gap-6 min-[961px]:grid-cols-[0.85fr_1.15fr] min-[961px]:gap-16">
        <div>
          <p className="eyebrow mb-3">Core expertise</p>
          <AccentHeading text="End-to-end, *API to interface.*" className="h2" />
        </div>
        <p className="text-[17px] leading-relaxed text-[var(--muted)]">
          Business applications, REST services and Angular interfaces, from requirements analysis to delivery. Used to
          working directly with clients in Agile teams, with a strong focus on code quality and maintainability.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 min-[640px]:max-[960px]:grid-cols-2 min-[961px]:grid-cols-4">
        {expertise.map((x, i) => {
          const Icon = icons[i]
          return (
            <Reveal key={x.title} delay={i * 60}>
              <div
                className={cn(
                  'flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1',
                  x.dark ? 'card-ink' : 'card',
                )}
              >
                <span
                  className={cn(
                    'grid h-10 w-10 place-items-center rounded-xl',
                    x.dark ? 'bg-[var(--blue)] text-white' : 'bg-[var(--blue-soft)] text-[#2459e0]',
                  )}
                >
                  <Icon size={19} />
                </span>
                <h3 className={cn('mt-5 text-[19px] font-semibold tracking-tight', x.dark && 'text-white')}>{x.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {x.items.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[12.5px] font-medium',
                        x.dark ? 'border border-white/10 bg-white/[0.06] text-[#e9edf5]' : 'bg-[var(--page)] text-[#1d2433]',
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {x.note && <p className="mt-auto pt-5 text-[13.5px] leading-snug text-[var(--on-ink-muted)]">{x.note}</p>}
              </div>
            </Reveal>
          )
        })}
      </div>

      {/* Additional skills */}
      <Reveal className="mt-4">
        <div className="card grid gap-5 p-6 min-[640px]:max-[960px]:grid-cols-2 min-[961px]:grid-cols-5">
          {additionalSkills.map((g) => (
            <div key={g.label}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">{g.label}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text)]">{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
