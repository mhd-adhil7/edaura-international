import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Reveal from '../Reveal'

const partners = Array.from({ length: 8 })

export default function UniversitiesPreview() {
  return (
    <section className="section universities-preview" aria-labelledby="universities-preview-title">
      <div className="container">
        <div className="universities-preview__top">
          <div>
            <Reveal as="p" className="eyebrow">University associations</Reveal>
            <AnimatedHeading
              as="h2"
              id="universities-preview-title"
              className="h-lg"
              lines={[
                <>Strong Academic Connections.</>,
                <>
                  Greater <span className="serif gold">Opportunities.</span>
                </>,
              ]}
            />
          </div>
          <Reveal className="universities-preview__count" delay={0.08}>
            <strong>
              22<span>+</span>
            </strong>
            <p>University relationships in India</p>
          </Reveal>
        </div>

        <div className="universities-preview__body">
          <div className="partner-grid">
            {partners.map((_, index) => (
              <Reveal className="partner-tile" key={index} delay={index * 0.035}>
                <span className="partner-tile__mark" aria-hidden="true" />
                <span className="partner-tile__label">Partner university</span>
                <span className="partner-tile__note">Official logo pending approval</span>
              </Reveal>
            ))}
          </div>

          <Reveal as="div" className="universities-preview__aside" delay={0.12}>
            <p className="body-copy">
              Edaura works with a growing network of university relationships across India. Official
              partner names and marks will be published once written approvals are in place.
            </p>
            <Button to="/universities" variant="ghost" size="sm">
              View University Associations
            </Button>
            <p className="note">
              Logo slots are intentionally unpopulated. No partner identity has been invented.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
