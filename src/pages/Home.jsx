import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Stats from '../components/home/Stats'
import AboutIntro from '../components/home/AboutIntro'
import Brands from '../components/home/Brands'
import StudyAbroadBand from '../components/home/StudyAbroadBand'
import AcademyPreview from '../components/home/AcademyPreview'
import PlusPreview from '../components/home/PlusPreview'
import UniversitiesPreview from '../components/home/UniversitiesPreview'
import CTASection from '../components/CTASection'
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
      <StudyAbroadBand />
      <AcademyPreview />
      <PlusPreview />
      <UniversitiesPreview />
      <CTASection
        image="campus-hall"
        imageAlt="A tiered university lecture theatre"
      />
    </>
  )
}
