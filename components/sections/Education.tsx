import { GraduationCap, MapPin, Languages } from 'lucide-react'
import { education, languages } from '@/data/profile'
import { SectionHeader } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'

// Oldest first so the track reads left → right
const degrees = [...education].reverse()
const years = [degrees[0].start, ...degrees.map((d) => d.end)]

export default function Education() {
  return (
    <section id="education" className="mx-auto w-full max-w-[1200px] px-6 pb-24 sm:pb-32">
      <SectionHeader eyebrow="Education" title="Six years of *computer science.*" className="mb-12" />

      <div className="grid gap-4 min-[961px]:grid-cols-[2fr_1fr]">
        <Reveal>
          <div className="card h-full p-6 sm:p-8">
            {/* Year track */}
            <div className="relative hidden sm:block" aria-hidden>
              <div className="absolute inset-x-[10px] top-[9px] h-[2px] rounded-full bg-[var(--line)]" />
              <div
                className="absolute left-[10px] right-[10px] top-[9px] h-[2px] rounded-full"
                style={{ background: 'linear-gradient(90deg, #8fb0ff, var(--blue))' }}
              />
              <div className="relative flex justify-between">
                {years.map((y, i) => (
                  <div key={y} className={`flex flex-col ${i === 0 ? 'items-start' : i === years.length - 1 ? 'items-end' : 'items-center'}`}>
                    <span
                      className={`block h-5 w-5 rounded-full border-[3px] border-white shadow-[0_0_0_1px_var(--line)] ${
                        i === years.length - 1 ? 'bg-[var(--blue)]' : 'bg-[#8fb0ff]'
                      }`}
                    />
                    <span className="mt-2 block font-mono text-[12px] text-[var(--muted)]">{y}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:mt-6 sm:grid-cols-2">
              {degrees.map((d) => (
                <article key={d.id} className="flex flex-col rounded-[20px] border border-[var(--line)] bg-[var(--page)] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-[#2459e0] ring-1 ring-[var(--line)]">
                      <GraduationCap size={19} />
                    </span>
                    <span className="font-mono text-[12px] text-[var(--muted)]">
                      {d.start} — {d.end}
                    </span>
                  </div>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-[#2459e0]">{d.level}</p>
                  <h3 className="mt-1.5 text-[18px] font-semibold leading-snug tracking-tight">{d.degree}</h3>
                  <p className="mt-3 text-[15px] font-semibold">{d.school}</p>
                  <p className="text-[13.5px] leading-snug text-[var(--muted)]">{d.schoolFull}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[13px] text-[var(--muted)]">
                    <MapPin size={13} /> {d.location}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {d.topics.map((t) => (
                      <span key={t} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-[#3c4560] ring-1 ring-[var(--line)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="card-ink flex h-full flex-col p-6 sm:p-8">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--blue)] text-white">
              <Languages size={19} />
            </span>
            <h3 className="mt-5 text-[19px] font-semibold tracking-tight text-white">Languages</h3>
            <p className="mt-1 text-[14px] text-[var(--on-ink-muted)]">Comfortable working with French and English-speaking clients.</p>
            <ul className="mt-6 space-y-5">
              {languages.map((l) => (
                <li key={l.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[15px] font-medium text-white">{l.name}</span>
                    <span className="font-mono text-[12px] text-[var(--on-ink-muted)]">{l.level}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-5 gap-1" role="img" aria-label={`${l.name}: ${l.level}`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 rounded-full"
                        style={{ background: i < l.score ? 'var(--blue)' : 'rgba(255,255,255,0.12)' }}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
