import Nav from '@/components/sections/Nav'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import Expertise from '@/components/sections/Expertise'
import Experience from '@/components/sections/Experience'
import Work from '@/components/sections/Work'
import Process from '@/components/sections/Process'
import Education from '@/components/sections/Education'
import Testimonials from '@/components/sections/Testimonials'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main>
      {/* Rendered outside every section so no section stacking context can cover the fixed menu */}
      <Nav />
      <Hero />
      <Stats />
      <Expertise />
      <Experience />
      <Work />
      <Process />
      <Education />
      <Testimonials />
      <Contact />
    </main>
  )
}
