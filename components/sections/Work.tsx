import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { caseStudy, sideCases, websites, countryFlags } from '@/data/profile'
import { SectionHeader } from '@/components/kit/SectionHeading'
import Reveal from '@/components/kit/Reveal'

// 7 client websites on a 6-column grid: rows of 2 · 3 · 2
const spans = [3, 3, 2, 2, 2, 3, 3].map((n, i) =>
  (i === 6 ? 'min-[640px]:max-[960px]:col-span-2 ' : '') + (n === 3 ? 'min-[961px]:col-span-3' : 'min-[961px]:col-span-2'),
)

export default function Work() {
  return (
    <section id="work" className="mx-auto w-full max-w-[1200px] px-6 pb-24 pt-24 sm:pb-32 sm:pt-32">
      <SectionHeader eyebrow="Selected projects" title="Case studies, *not just screenshots.*" className="mb-12" />

      {/* Featured case study */}
      <Reveal>
        <article className="card grid overflow-hidden min-[961px]:grid-cols-[1.25fr_0.75fr]">
          <a
            href={caseStudy.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-[3/2] overflow-hidden bg-[var(--page)] min-[961px]:aspect-auto min-[961px]:min-h-[440px]"
          >
            <Image
              src={caseStudy.image}
              alt={`${caseStudy.title} on desktop and mobile`}
              fill
              sizes="(max-width: 960px) 100vw, 700px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </a>
          <div className="flex flex-col gap-5 p-7 sm:p-9">
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.tags.map((t) => (
                <span key={t} className="rounded-full bg-[var(--page)] px-2.5 py-1 text-[12px] font-medium text-[var(--muted)]">
                  {t}
                </span>
              ))}
            </div>
            <h3 className="h3">{caseStudy.title}</h3>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">Challenge</p>
              <p className="mt-1.5 text-[15px] leading-relaxed">{caseStudy.challenge}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">What I built</p>
              <p className="mt-1.5 text-[15px] leading-relaxed">{caseStudy.built}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {caseStudy.tech.map((t) => (
                <span key={t} className="rounded-full bg-[var(--blue-soft)] px-2.5 py-1 text-[12px] font-medium text-[#1d3a8a]">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={caseStudy.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#2459e0]"
            >
              Visit the product <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      </Reveal>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {sideCases.map((c, i) => (
          <Reveal key={c.title} delay={i * 60}>
            <article className="card-ink h-full p-7">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#a9c0ff]">{c.meta}</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight text-white">{c.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#c4cad8]">{c.text}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tech.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[12px] font-medium text-[#e9edf5]">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Client websites */}
      <div className="mt-16 flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-[24px] font-semibold tracking-tight">Client websites</h3>
        <p className="text-[14px] text-[var(--muted)]">Designed from Figma · SEO · performance · live today</p>
      </div>
      <div className="mt-6 grid gap-4 min-[640px]:max-[960px]:grid-cols-2 min-[961px]:grid-cols-6">
        {websites.map((w, i) => (
          <Reveal key={w.title} delay={(i % 2) * 60} className={spans[i]}>
            <a
              href={w.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group block h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-[var(--page)]">
                <Image
                  src={w.image}
                  alt={`${w.title} website on desktop and mobile`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 800px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="text-[16px] font-semibold tracking-tight">{w.title}</p>
                  <p className="text-[13px] text-[var(--muted)]">
                    {w.type} · {countryFlags[w.country]}
                  </p>
                </div>
                <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[var(--page)] text-[var(--ink)] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
