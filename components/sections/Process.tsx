import { process } from '@/data/profile'
import { SectionHeader } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'
import { cn } from '@/lib/utils'

export default function Process() {
  return (
    <section id="how" className="mx-auto w-full max-w-[1200px] px-6 pb-24 sm:pb-32">
      <SectionHeader eyebrow="How I work" title="From user story *to production.*" className="mb-12" />
      <ol className="grid gap-x-6 gap-y-8 min-[640px]:max-[960px]:grid-cols-2 min-[961px]:grid-cols-4">
        {process.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 60}>
            <div className={cn('border-t-2 pt-5', p.accent ? 'border-[var(--blue)]' : 'border-[var(--ink)]')}>
              <p className={cn('font-mono text-[12px]', p.accent ? 'text-[#2459e0]' : 'text-[var(--muted)]')}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-2 text-[19px] font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
