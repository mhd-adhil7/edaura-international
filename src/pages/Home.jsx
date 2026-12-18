import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import AboutIntro from '../components/home/AboutIntro'
import Brands from '../components/home/Brands'
import DestinationShowcase from '../components/home/DestinationShowcase'
import TrendingCourses from '../components/home/TrendingCourses'
import PlusPreview from '../components/home/PlusPreview'
import CTASection from '../components/CTASection'
import Mark from '../components/Mark'
import '../styles/home.css'

export default function Home() {
  return (
    <>
      <SEO
        title="Global Education, Flexible Pathways & Student Support"
        description="Edaura International connects students and working professionals with global education opportunities, flexible learning pathways and dedicated student support across India and the UAE."
      />
      <Hero />
      <Stats />
      <AboutIntro />
      <Brands />
      <DestinationShowcase />
      <TrendingCourses />
      <PlusPreview />
      <CTASection
        title={['Your Next Chapter', <>Starts <Mark>Here.</Mark></>]}
        image="campus-hall"
        imageAlt="A tiered university lecture theatre"
      />
    </>
  )
}
