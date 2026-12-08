import Image from 'next/image'
import { Download, CheckCircle2 } from 'lucide-react'
import { profile, heroStack } from '@/data/profile'
import { AccentHeading } from '@/components/kit/SectionHeading'
import Button from '@/components/kit/Button'

export default function Hero() {
  return (
    <header id="about" className="on-ink relative isolate w-full overflow-hidden pb-36 pt-32 sm:pb-40 sm:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[var(--ink)]">
        <div className="hero-grid" />
        <div className="halo" style={{ top: '-140px', left: '-80px', width: 460, height: 460, background: 'var(--blue)', opacity: 0.35 }} />
        <div className="halo" style={{ top: '20%', right: '-120px', width: 420, height: 420, background: 'var(--violet)', opacity: 0.25 }} />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-14 px-6 min-[961px]:grid-cols-[1.15fr_0.85fr] landscape-hero">
        {/* Left */}
        <div>
          <span className="pill border border-white/12 px-3.5 py-1.5 text-[13px] text-[#d7dceb]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--mint)]" />
            Open to new opportunities · {profile.location}
          </span>

          <AccentHeading tag="h1" className="h1 mt-7 text-white" text={'Full Stack *Java\u00a0/\u00a0Angular* engineer.'} />

          <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-[var(--on-ink-muted)]">
            <strong className="font-semibold text-white">4 years</strong> building business applications for
            international clients — from requirements analysis to delivery. Secure Spring Boot APIs, clean Angular
            interfaces, tested and maintainable code.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#experience" variant="white" icon="right">
              See my experience
            </Button>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className="btn btn-outline">
                <Download size={16} /> Download CV
              </a>
            ) : (
              <Button href="#contact" variant="outline" bubble={false}>
                Get in touch
              </Button>
            )}
          </div>

          <ul className="mt-11 flex flex-wrap gap-2 font-mono text-[12.5px] text-[#c9cfdc]">
            {heroStack.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — portrait + facts */}
        <div className="relative mx-auto w-full max-w-[420px] min-[961px]:mr-0">
          <div className="relative aspect-[1/1.08] overflow-hidden rounded-[28px] ring-1 ring-white/10">
            <Image
              src={profile.avatar}
              alt="Portrait of Hamza Beizig"
              fill
              priority
              sizes="(max-width: 960px) 90vw, 420px"
              className="object-cover"
            />
          </div>

          <div className="absolute -left-4 bottom-8 w-[250px] rounded-2xl bg-white p-4 text-[var(--ink)] shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:-left-10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">Currently</p>
            <p className="mt-1 text-[15px] font-semibold">DIGCODER · Full Stack</p>
            <p className="mt-0.5 text-[13px] leading-snug text-[var(--muted)]">
              Easy by Exceliances — wealth planning SaaS (France)
            </p>
          </div>

          <div className="absolute -right-3 top-8 hidden rounded-2xl border border-white/12 bg-[#141a29] px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.35)] min-[480px]:block sm:-right-6">
            <p className="flex items-center gap-1.5 font-mono text-[12px] text-[var(--mint)]">
              <CheckCircle2 size={13} /> migrated to
            </p>
            <p className="mt-1 font-mono text-[13px] text-white">Java 21 · Spring Boot 4.1 · Angular 21</p>
          </div>
        </div>
      </div>
    </header>
  )
}
