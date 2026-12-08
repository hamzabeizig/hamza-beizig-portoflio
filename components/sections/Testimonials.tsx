import Image from 'next/image'
import { Quote } from 'lucide-react'
import { testimonials, companies } from '@/data/profile'
import { SectionHeader } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'
import Carousel from '@/components/kit/Carousel'
import Marquee from '@/components/kit/Marquee'

type T = (typeof testimonials)[number]

function Person({ t, dark }: { t: T; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Image src={t.avatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
      <div>
        <p className={`text-[14.5px] font-semibold ${dark ? 'text-white' : 'text-[var(--text)]'}`}>{t.name}</p>
        <p className={`text-[13px] ${dark ? 'text-[var(--on-ink-muted)]' : 'text-[var(--muted)]'}`}>{t.role}</p>
      </div>
    </div>
  )
}

function Featured({ t }: { t: T }) {
  return (
    <figure className="card-ink relative flex h-full flex-col overflow-hidden p-8 sm:p-10">
      <div className="halo" style={{ top: -80, right: -60, width: 280, height: 280, background: 'var(--blue)', opacity: 0.35 }} />
      <Quote size={40} className="relative text-[var(--blue)]" fill="currentColor" strokeWidth={0} aria-hidden />
      <blockquote className="relative mt-6 flex-1 text-[19px] font-medium leading-[1.5] tracking-tight text-white sm:text-[24px]">
        {t.quote}
      </blockquote>
      <figcaption className="relative mt-8 border-t border-white/10 pt-6">
        <Person t={t} dark />
      </figcaption>
    </figure>
  )
}

function Small({ t }: { t: T }) {
  return (
    <figure className="card flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1">
      <Quote size={22} className="text-[#8fb0ff]" fill="currentColor" strokeWidth={0} aria-hidden />
      <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-[#2a3142]">{t.quote}</blockquote>
      <figcaption className="mt-5">
        <Person t={t} />
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  const [first, ...rest] = testimonials
  return (
    <section id="testimonials" className="mx-auto w-full max-w-[1200px] px-6 pb-24 sm:pb-32">
      <SectionHeader eyebrow="Testimonials" title="People I've *built* with." className="mb-12" />

      {/* Desktop: featured quote + stacked column */}
      <div className="hidden gap-4 min-[961px]:grid min-[961px]:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <Featured t={first} />
        </Reveal>
        <div className="grid gap-4">
          {rest.map((t, i) => (
            <Reveal key={t.name} delay={(i + 1) * 60}>
              <Small t={t} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Mobile / tablet carousel */}
      <div className="min-[961px]:hidden">
        <Carousel slideClass="basis-[88%] sm:basis-[70%]">
          {testimonials.map((t, i) => (i === 0 ? <Featured key={t.name} t={t} /> : <Small key={t.name} t={t} />))}
        </Carousel>
      </div>

      <div className="mt-16">
        <p className="eyebrow mb-6 text-center">Companies &amp; clients I&apos;ve worked with</p>
        <Marquee
          items={companies.map((c) => (
            <span key={c} className="company-name whitespace-nowrap text-[18px] font-semibold tracking-tight">
              {c}
            </span>
          ))}
        />
      </div>
    </section>
  )
}
