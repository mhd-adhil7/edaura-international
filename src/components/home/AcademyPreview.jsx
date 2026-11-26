import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Reveal from '../Reveal'
import { programs } from '../../data/site'
import { useContactModal } from '../../context/ContactModalContext'

export default function AcademyPreview() {
  const sectionRef = useRef(null)
  const { tryAutoOpenFromAcademy } = useContactModal()

  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          tryAutoOpenFromAcademy()
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [tryAutoOpenFromAcademy])

  return (
    <section
      ref={sectionRef}
      className="section academy-preview"
      aria-labelledby="academy-preview-title"
    >
      <div className="container academy-preview__grid">
        <div className="academy-preview__sticky">
          <Reveal as="p" className="eyebrow">Edaura Academy</Reveal>
          <AnimatedHeading
            as="h2"
            id="academy-preview-title"
            className="h-lg"
            lines={[
              <>Learning That</>,
              <>
                Moves With <span className="serif gold">You.</span>
              </>,
            ]}
          />
          <Reveal as="p" className="body-copy" delay={0.08}>
            Flexible academic pathways for working professionals and students balancing study with
            work, family and everything in between.
          </Reveal>
          <div className="academy-preview__media-wrap">
            <span className="academy-preview__frame" aria-hidden="true" />
            <Reveal className="academy-preview__image" data-reveal-clip delay={0.12}>
              <Img
                name="academy-online"
                alt="An online learning session viewed on a laptop at a desk"
                sizes="(max-width: 900px) 92vw, 36vw"
              />
              <span className="academy-preview__image-tag">Flexible learning</span>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <Button to="/academy" variant="ghost">
              Explore Academy
            </Button>
          </Reveal>
        </div>

        <div className="academy-preview__list">
          <div className="academy-preview__list-head">
            <span>Programme categories</span>
            <span>Six pathways</span>
          </div>
          {programs.map((program, index) => (
            <Reveal as="div" key={program.name} delay={index * 0.04}>
              <Link to="/academy" className="program-row">
                <span className="program-row__name">{program.name}</span>
                <span className="program-row__copy">{program.copy}</span>
                <ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
          <Reveal as="p" className="academy-preview__disclaimer note" delay={0.1}>
            Learning mode, attendance, examinations and credit acceptance depend on the selected
            programme and receiving university.
          </Reveal>
        </div>
      </div>
    </section>
  )
}
