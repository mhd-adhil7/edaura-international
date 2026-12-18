import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import Mark from '../components/Mark'
import { Button, LinkArrow } from '../components/Buttons'
import { useContactModal } from '../context/ContactModalContext'

export default function NotFound() {
  const { openContactModal } = useContactModal()

  return (
    <>
      <SEO title="Page not found" description="The page you are looking for could not be found." />
      <section className="not-found">
        <div className="container not-found__layout">
          <Reveal className="not-found__copy">
            <p className="eyebrow">Off the map</p>
            <h1 className="display">
              This path doesn’t <Mark>exist.</Mark>
            </h1>
            <p className="lead">
              The page you’re looking for may have moved. Return home or contact Edaura.
            </p>
            <div className="not-found__actions">
              <Button to="/">Back to Home</Button>
              <LinkArrow onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}>
                Contact Us
              </LinkArrow>
            </div>
          </Reveal>

          <Reveal className="not-found__panel on-dark" delay={0.08} aria-hidden="true">
            <div className="not-found__panel-top">
              <span className="not-found__panel-label">Error / 404</span>
              <span className="dot" />
            </div>
            <span className="not-found__panel-number">404</span>
            <div className="not-found__panel-foot">
              <span className="not-found__panel-rule" />
              <span className="not-found__panel-label">Page not found</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
