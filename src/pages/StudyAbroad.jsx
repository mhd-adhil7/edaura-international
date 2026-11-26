import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CTASection from '../components/CTASection'
import { Button } from '../components/Buttons'
import { useContactModal } from '../context/ContactModalContext'
import {
  company,
  connectedSupport,
  plusServices,
  studyAudience,
  studyIntro,
  studyPerspective,
} from '../data/approved'

export default function StudyAbroad() {
  const { openContactModal } = useContactModal()

  return (
    <>
      <SEO title="Study Abroad" description={studyIntro} />
      <PageHero
        breadcrumb="Study Abroad"
        eyebrow="Overseas education"
        title={['For students ready to', <>explore education <span className="serif gold">beyond borders.</span></>]}
        lead={studyIntro}
        aside="An international perspective"
        meta={[
          { label: 'Brand', value: 'Edaura International' },
          { label: 'Presence', value: company.presenceShort },
          { label: 'Focus', value: 'Overseas education' },
        ]}
        image="students-walking"
        imageAlt="Students walking along a university campus path"
        imageTag="Overseas education"
        variant="panorama"
      />

      <section className="page-section" aria-labelledby="study-approach-title">
        <div className="container study-approach__grid">
          <div className="study-approach__visual">
            <Reveal className="study-approach__media" data-parallax data-reveal-clip>
              <Img
                name="students-collaboration"
                alt="Students collaborating around a table with laptops"
                sizes="(max-width: 1024px) 92vw, 42vw"
              />
            </Reveal>
            <Reveal className="study-approach__media-note" delay={0.06}>
              <span>An international perspective</span>
              <p>India and the UAE</p>
            </Reveal>
          </div>

          <div className="prose-block">
            <Reveal as="p" className="eyebrow">Edaura International</Reveal>
            <AnimatedHeading
              as="h2"
              id="study-approach-title"
              className="h-md"
              lines={['An international', <>perspective<span className="serif gold">.</span></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {studyPerspective}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-section page-section--surface" aria-labelledby="study-support-title">
        <div className="container split">
          <div className="prose-block">
            <Reveal as="p" className="eyebrow">Overseas education</Reveal>
            <AnimatedHeading
              as="h2"
              id="study-support-title"
              className="h-md"
              lines={['Who we', <>serve<span className="serif gold">.</span></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {studyAudience}
            </Reveal>
            <Reveal as="div" className="study-support__actions" delay={0.1}>
              <Button
                onClick={(event) =>
                  openContactModal({ subject: 'Study Abroad', triggerEl: event.currentTarget })
                }
              >
                Contact Edaura
              </Button>
              <Button to="/edaura-plus" variant="ghost">
                Explore Edaura Plus
              </Button>
            </Reveal>
          </div>

          <Reveal as="div" className="study-support__panel" delay={0.08}>
            <p className="eyebrow">Connected student support</p>
            <p className="note">{connectedSupport}</p>
            <div className="study-support__mini-grid">
              {plusServices.map((service) => (
                <div className="study-support__mini-card" key={service.title}>
                  <h3>{service.title}</h3>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura International"
        title={['Explore your', <>next <span className="serif gold">step.</span></>]}
        description="Explore your next step at www.edaurainternational.com"
        image="travel-plane"
        imageAlt="An aeroplane wing above clouds at sunset"
        primaryLabel="Contact Edaura"
        secondaryLabel="Explore Edaura Plus"
        secondaryTo="/edaura-plus"
      />
    </>
  )
}
