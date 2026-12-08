import { stats, countryFlags } from '@/data/profile'
import Reveal from '@/components/kit/Reveal'

export default function Stats() {
  return (
    <section className="relative z-20 mx-auto -mt-20 w-full max-w-[1200px] px-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 min-[961px]:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 60}>
            <div className="card h-full p-5 sm:p-6">
              <div className="stat-num text-[30px] font-semibold leading-none tracking-tight sm:text-[38px]">{s.value}</div>
              <div className="mt-3 text-[13.5px] leading-snug text-[var(--muted)]">{s.label}</div>
              {s.countries && (
                <div className="mt-3 flex gap-1.5">
                  {s.countries.map((c) => (
                    <span
                      key={c}
                      title={c}
                      className="grid h-6 w-6 place-items-center rounded-full bg-[var(--page)] text-[13px] ring-1 ring-[var(--line)]"
                    >
                      {countryFlags[c]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
