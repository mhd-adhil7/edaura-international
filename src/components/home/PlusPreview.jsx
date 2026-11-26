import { Banknote, Landmark, Plane, ShieldCheck } from 'lucide-react'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Reveal from '../Reveal'
import { services } from '../../data/site'

const icons = {
  landmark: Landmark,
  banknote: Banknote,
  plane: Plane,
  shield: ShieldCheck,
}

export default function PlusPreview() {
  return (
    <section className="section section--surface plus-preview" aria-labelledby="plus-preview-title">
      <div className="container">
        <div className="plus-preview__head">
          <div>
            <Reveal as="p" className="eyebrow">Edaura Plus</Reveal>
            <AnimatedHeading
              as="h2"
              id="plus-preview-title"
              className="h-lg"
              lines={[
                <>Everything You Need.</>,
                <>
                  Beyond the <span className="serif gold">Classroom.</span>
                </>,
              ]}
            />
          </div>
          <Reveal as="div" className="plus-preview__head-aside" delay={0.08}>
            <p className="body-copy">
              Practical support for the details that sit around study — finance, currency, travel
              and insurance.
            </p>
            <Button to="/edaura-plus" variant="ghost" size="sm">
              Explore Student Support
            </Button>
          </Reveal>
        </div>

        <div className="plus-preview__grid">
          <Reveal className="plus-preview__media" data-reveal-clip delay={0.06}>
            <Img
              name="travel-airport"
              alt="A student waiting in an airport departure lounge"
              sizes="(max-width: 900px) 92vw, 38vw"
            />
            <div className="plus-preview__media-copy">
              <span>Support beyond study</span>
              <p>One group, connected around the student journey.</p>
            </div>
          </Reveal>

          <div className="plus-preview__services">
            {services.map((service, index) => {
              const Icon = icons[service.icon]
              return (
                <Reveal className="service-card" key={service.title} delay={index * 0.06}>
                  <div className="service-card__icon-wrap" aria-hidden="true">
                    <Icon
                      className="service-card__icon"
                      size={19}
                      strokeWidth={1.6}
                    />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal as="p" className="plus-preview__note note" delay={0.08}>
          Service availability and terms are determined by the relevant providers. Loan approval is
          subject to the lender’s assessment.
        </Reveal>
      </div>
    </section>
  )
}
