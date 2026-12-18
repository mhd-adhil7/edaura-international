import { Banknote, Landmark, Plane, ShieldAlert, ShieldCheck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Mark from '../components/Mark'
import CTASection from '../components/CTASection'
import { plusDisclaimer, plusIntro, plusServices } from '../data/approved'

const icons = {
  landmark: Landmark,
  banknote: Banknote,
  plane: Plane,
  shield: ShieldCheck,
}

const cardMediaPositions = {
  'Education loan support': '50% 52%',
  'Forex assistance': '50% 48%',
  'Travel tickets': '50% 58%',
  'Insurance assistance': '50% 52%',
}

export default function EdauraPlus() {
  return (
    <>
      <SEO title="Edaura Plus" description={plusIntro} />
      <PageHero
        breadcrumb="Edaura Plus"
        eyebrow="Student assistance"
        title={['Practical support', <>for the <Mark>journey ahead.</Mark></>]}
        lead={plusIntro}
        aside="Education finance and travel assistance"
        meta={[
          { label: 'Brand', value: 'Edaura Plus' },
          { label: 'Services', value: 'Four services' },
          { label: 'Presence', value: 'India · UAE' },
        ]}
        image="travel-airport"
        imageAlt="A student waiting in an airport departure lounge"
        imageTag="Student assistance"
        variant="band"
        reverse
      />

      <section className="page-section" aria-labelledby="plus-services-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <Reveal as="p" className="eyebrow">Edaura Plus</Reveal>
              <AnimatedHeading
                as="h2"
                id="plus-services-title"
                className="h-lg"
                lines={['Practical support for', <>the <Mark>journey ahead.</Mark></>]}
              />
            </div>
            <Reveal as="div" className="section-head__aside" delay={0.06}>
              <p className="body-copy">Education finance and travel assistance.</p>
            </Reveal>
          </div>

          <ol className="service-grid">
            {plusServices.map((service, index) => {
              const Icon = icons[service.icon]
              const number = String(index + 1).padStart(2, '0')
              const cardImage = service.image === 'assistance-finance' ? 'about-team' : service.image
              const objectPosition = cardMediaPositions[service.title] || '50% 50%'
              return (
                <Reveal as="li" className="service" key={service.title} delay={(index % 2) * 0.08}>
                  <div className="service__media media">
                    <Img
                      name={cardImage}
                      alt={service.imageAlt}
                      style={{ objectPosition }}
                      sizes="(max-width: 768px) 92vw, 22vw"
                    />
                  </div>
                  <div className="service__body">
                    <div className="service__top">
                      <span className="service__num">{number}</span>
                      <span className="service__icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.6} />
                      </span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          <Reveal as="div" className="legal-note page-note" delay={0.06}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{plusDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Plus"
        title={['Practical support', <>for the <Mark>journey ahead.</Mark></>]}
        description={plusIntro}
        image="travel-plane"
        imageAlt="An aeroplane wing above clouds at sunset"
        primaryLabel="Contact Edaura"
        secondaryLabel="Explore Study Abroad"
        secondaryTo="/study-abroad"
      />
    </>
  )
}
