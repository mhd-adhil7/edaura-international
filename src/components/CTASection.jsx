import AnimatedHeading from './AnimatedHeading'
import { Button } from './Buttons'
import Img from './Img'
import Reveal from './Reveal'
import { useContactModal } from '../context/ContactModalContext'

export default function CTASection({
  eyebrow = 'Start a conversation',
  title = ['Your Next Chapter', 'Starts Here.'],
  description = "Let's discover the right education pathway for your future.",
  image = 'students-city',
  imageAlt = 'Friends overlooking a city at sunset',
  primaryLabel = 'Book a Consultation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Study Abroad',
  secondaryTo = '/study-abroad',
}) {
  const { openContactModal } = useContactModal()
  const opensModal = !primaryTo || primaryTo === '/contact'

  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="band band--navy cta__band on-dark">
        <div className="cta__rings" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="cta__inner">
          <Reveal className="cta__media media" data-reveal-clip>
            <Img name={image} alt={imageAlt} sizes="(max-width: 900px) 92vw, 40vw" />
          </Reveal>

          <div className="cta__copy">
            <Reveal as="p" className="eyebrow eyebrow--light">
              {eyebrow}
            </Reveal>
            <AnimatedHeading as="h2" className="h-xl" lines={title} id="cta-title" />
            <Reveal as="p" className="lead cta__lead" delay={0.08}>
              {description}
            </Reveal>
            <Reveal as="div" className="cta__actions" delay={0.12}>
              {opensModal ? (
                <Button
                  variant="light"
                  onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
                >
                  {primaryLabel}
                </Button>
              ) : (
                <Button to={primaryTo} variant="light">
                  {primaryLabel}
                </Button>
              )}
              {secondaryLabel ? (
                <Button to={secondaryTo} variant="outline-light">
                  {secondaryLabel}
                </Button>
              ) : null}
            </Reveal>
            <Reveal as="div" className="cta__meta" delay={0.16}>
              <span>India</span>
              <span aria-hidden="true">·</span>
              <span>UAE</span>
              <span className="cta__meta-rule" aria-hidden="true" />
              <span>Est. 2023</span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
