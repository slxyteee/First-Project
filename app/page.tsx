import Hero from '@/components/home/Hero'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import Philosophy from '@/components/home/Philosophy'
import Capabilities from '@/components/home/Capabilities'
import Awards from '@/components/home/Awards'
import Testimonials from '@/components/home/Testimonials'
import ContactCTA from '@/components/home/ContactCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Philosophy />
      <Capabilities />
      <Awards />
      <Testimonials />
      <ContactCTA />
    </>
  )
}
