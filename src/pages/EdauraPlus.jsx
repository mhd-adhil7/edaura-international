import { Banknote, Landmark, Plane, ShieldAlert, ShieldCheck } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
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
    <div className="plus-page">
      <SEO title="Edaura Plus" description={plusIntro} />
      <PageHero
        breadcrumb="Edaura Plus"
        eyebrow="Student assistance"
        title={['Practical support', <>for the <span className="serif gold">journey ahead.</span></>]}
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
        variant="compact"
      />

      <section className="page-section" aria-labelledby="plus-services-title">
        <div className="container">
          <div className="plus-services__head">
            <div>
              <Reveal as="p" className="eyebrow">Edaura Plus</Reveal>
              <AnimatedHeading
                as="h2"
                id="plus-services-title"
                className="h-lg"
                lines={['Practical support for', <>the <span className="serif gold">journey ahead.</span></>]}
              />
            </div>
            <Reveal as="p" className="body-copy" delay={0.06}>
              Education finance and travel assistance.
            </Reveal>
          </div>

          <div className="plus-services__grid">
            {plusServices.map((service, index) => {
              const Icon = icons[service.icon]
              const number = String(index + 1).padStart(2, '0')
              const cardImage = service.image === 'assistance-finance' ? 'about-team' : service.image
              const objectPosition = cardMediaPositions[service.title] || '50% 50%'
              return (
                <Reveal className="plus-service" key={service.title} delay={index * 0.05}>
                  <div className="plus-service__media">
                    <Img
                      name={cardImage}
                      alt={service.imageAlt}
                      style={{ objectPosition }}
                      sizes="(max-width: 768px) 92vw, 45vw"
                    />
                  </div>
                  <div className="plus-service__body">
                    <div className="plus-service__heading">
                      <span className="plus-service__num">{number}</span>
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                      <h3>{service.title}</h3>
                    </div>
                    <p>{service.copy}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal as="div" className="legal-note plus-services__disclaimer" delay={0.06}>
            <ShieldAlert size={17} strokeWidth={1.5} aria-hidden="true" />
            <p>{plusDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Edaura Plus"
        title={['Practical support', <>for the <span className="serif gold">journey ahead.</span></>]}
        description={plusIntro}
        image="travel-plane"
        imageAlt="An aeroplane wing above clouds at sunset"
        primaryLabel="Contact Edaura"
        secondaryLabel="Explore Study Abroad"
        secondaryTo="/study-abroad"
      />
    </div>
  )
}
