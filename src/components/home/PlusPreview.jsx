import { Banknote, Landmark, Plane, ShieldCheck } from 'lucide-react'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Mark from '../Mark'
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
    <section className="section plus-preview" aria-labelledby="plus-preview-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__copy">
            <Reveal as="p" className="eyebrow">Edaura Plus</Reveal>
            <AnimatedHeading
              as="h2"
              id="plus-preview-title"
              className="h-lg"
              lines={[
                <>Everything You Need.</>,
                <>
                  Beyond the <Mark>Classroom.</Mark>
                </>,
              ]}
            />
          </div>
          <Reveal as="div" className="section-head__aside" delay={0.08}>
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
          <ol className="stack">
            {services.map((service, index) => {
              const Icon = icons[service.icon]
              return (
                <li className="stack__card" key={service.title} style={{ '--i': index }}>
                  <div className="stack__top">
                    <span className="stack__num">{index + 1}</span>
                    <span className="stack__icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </li>
              )
            })}
          </ol>

          <div className="plus-preview__aside">
            <Reveal className="plus-preview__media media" data-reveal-clip>
              <Img
                name="travel-airport"
                alt="A student waiting in an airport departure lounge"
                sizes="(max-width: 900px) 92vw, 42vw"
              />
              <div className="plus-preview__media-copy on-dark">
                <span className="eyebrow eyebrow--light eyebrow--plain">Support beyond study</span>
                <p>One group, connected around the student journey.</p>
              </div>
            </Reveal>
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
