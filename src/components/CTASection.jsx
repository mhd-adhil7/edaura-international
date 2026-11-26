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
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-band__bg" aria-hidden="true">
        <Img name={image} alt={imageAlt} sizes="100vw" />
      </div>
      <div className="container cta-band__inner">
        <div className="cta-band__copy">
          <Reveal as="p" className="eyebrow eyebrow--light">
            {eyebrow}
          </Reveal>
          <AnimatedHeading as="h2" className="h-xl" lines={title} id="cta-title" />
          <Reveal as="p" className="cta-band__lead" delay={0.08}>
            {description}
          </Reveal>
        </div>
        <Reveal as="div" className="cta-band__actions" delay={0.12}>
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
          <div className="cta-band__meta">
            <span>India</span>
            <span aria-hidden="true">·</span>
            <span>UAE</span>
            <span className="cta-band__meta-rule" aria-hidden="true" />
            <span>Est. 2023</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
