import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Reveal from '../Reveal'
import { useContactModal } from '../../context/ContactModalContext'

const steps = [
  { title: 'Discover your direction', copy: 'Start with your goals, academic background and the kind of experience you want.' },
  { title: 'Shortlist the right fit', copy: 'Explore options that align with your profile, priorities and budget.' },
  { title: 'Prepare with clarity', copy: 'Build your application with guidance on documents, timelines and next steps.' },
  { title: 'Plan the move', copy: 'Prepare for travel, arrival and the practical details of studying away from home.' },
]

export default function StudyAbroadBand() {
  const { openContactModal } = useContactModal()

  return (
    <section className="section study-band" aria-labelledby="study-band-title">
      <div className="container study-band__grid">
        <div className="study-band__media">
          <Reveal className="study-band__image" data-reveal-clip delay={0.05}>
            <Img
              name="students-city"
              alt="Friends overlooking a city at sunset"
              sizes="(max-width: 900px) 92vw, 42vw"
            />
            <span className="tag tag--light study-band__tag">India · UAE</span>
          </Reveal>
          <Reveal className="study-band__caption" delay={0.14}>
            <p>Guidance from the first question to the first day.</p>
          </Reveal>
        </div>

        <div className="study-band__copy">
          <Reveal as="p" className="eyebrow eyebrow--light">Study abroad</Reveal>
          <AnimatedHeading
            as="h2"
            id="study-band-title"
            className="h-lg"
            lines={[
              <>Explore the World.</>,
              <>
                Expand Your <span className="serif gold">Future.</span>
              </>,
            ]}
          />
          <Reveal as="p" className="study-band__lead" delay={0.08}>
            Edaura International helps students and families explore international higher
            education with clear information, considered shortlisting and support through every
            stage.
          </Reveal>

          <ol className="study-band__steps">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={0.05 * index}>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="study-band__actions" delay={0.14}>
            <Button to="/study-abroad" variant="light">
              Explore Study Abroad
            </Button>
            <Button
              variant="outline-light"
              onClick={(event) =>
                openContactModal({ subject: 'Study Abroad', triggerEl: event.currentTarget })
              }
            >
              Talk to a Counsellor
            </Button>
          </Reveal>

          <Reveal as="p" className="note study-band__note" delay={0.18}>
            Destination options, eligibility and admission outcomes depend on your profile and the
            receiving institution. Edaura does not guarantee admission.
          </Reveal>
        </div>
      </div>
    </section>
  )
}
