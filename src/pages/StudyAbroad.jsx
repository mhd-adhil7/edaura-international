import { Banknote, Landmark, Plane, ShieldCheck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Mark from '../components/Mark'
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

const icons = { landmark: Landmark, banknote: Banknote, plane: Plane, shield: ShieldCheck }

export default function StudyAbroad() {
  const { openContactModal } = useContactModal()

  return (
    <>
      <SEO title="Study Abroad" description={studyIntro} />
      <PageHero
        breadcrumb="Study Abroad"
        eyebrow="Overseas education"
        title={['For students ready to', <>explore education <Mark>beyond borders.</Mark></>]}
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
        <div className="container split split--media-left">
          <div className="split__visual">
            <Reveal className="split__media media" data-parallax data-reveal-clip>
              <Img
                name="students-collaboration"
                alt="Students collaborating around a table with laptops"
                sizes="(max-width: 1024px) 92vw, 44vw"
              />
            </Reveal>
            <Reveal className="float-note" delay={0.08}>
              <span>An international perspective</span>
              <p>India and the UAE</p>
            </Reveal>
          </div>

          <div className="prose">
            <Reveal as="p" className="eyebrow">Edaura International</Reveal>
            <AnimatedHeading
              as="h2"
              id="study-approach-title"
              className="h-md"
              lines={['An international', <><Mark>perspective.</Mark></>]}
            />
            <Reveal as="p" className="body-copy" delay={0.06}>
              {studyPerspective}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="page-section page-section--band" aria-labelledby="study-support-title">
        <div className="band band--mist">
          <div className="container split split--support">
            <div className="prose">
              <Reveal as="p" className="eyebrow">Overseas education</Reveal>
              <AnimatedHeading
                as="h2"
                id="study-support-title"
                className="h-md"
                lines={['Who we', <><Mark>serve.</Mark></>]}
              />
              <Reveal as="p" className="body-copy" delay={0.06}>
                {studyAudience}
              </Reveal>
              <Reveal as="div" className="prose__actions" delay={0.1}>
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

            <Reveal as="div" className="support-panel" delay={0.08}>
              <p className="eyebrow">Connected student support</p>
              <p className="support-panel__copy">{connectedSupport}</p>
              <ul className="support-panel__grid">
                {plusServices.map((service) => {
                  const Icon = icons[service.icon]
                  return (
                    <li className="support-panel__item" key={service.title}>
                      <span className="support-panel__icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                      <h3>{service.title}</h3>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura International"
        title={['Explore your', <>next <Mark>step.</Mark></>]}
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
