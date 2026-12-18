import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Mark from '../Mark'
import Reveal from '../Reveal'
import { programs, programTabs } from '../../data/site'
import { useContactModal } from '../../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../../utils/motion'

const programByName = Object.fromEntries(programs.map((program) => [program.name, program]))

/**
 * Edaura Academy programme categories, browsable by tab.
 * Every category stays in the DOM; inactive panels are hidden.
 */
export default function TrendingCourses() {
  const sectionRef = useRef(null)
  const tabRefs = useRef([])
  const panelsRef = useRef(null)
  const firstRun = useRef(true)
  const [active, setActive] = useState(0)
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

  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return undefined
    }
    const panel = panelsRef.current?.querySelector(`#program-panel-${programTabs[active].id}`)
    if (!panel || prefersReducedMotion()) return undefined
    const tween = gsap.fromTo(
      panel.querySelectorAll('.course-card'),
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' },
    )
    return () => tween.kill()
  }, [active])

  const focusTab = (index) => {
    const next = (index + programTabs.length) % programTabs.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onTabKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(programTabs.length - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="section courses"
      aria-labelledby="academy-preview-title"
    >
      <div className="container">
        <div className="courses__head">
          <Reveal as="p" className="eyebrow eyebrow--plain">Edaura Academy</Reveal>
          <AnimatedHeading
            as="h2"
            id="academy-preview-title"
            className="h-lg"
            lines={[
              <>
                Learning That <Mark>Moves With You.</Mark>
              </>,
            ]}
          />
          <Reveal as="p" className="body-copy" delay={0.08}>
            Flexible academic pathways for working professionals and students balancing study with
            work, family and everything in between.
          </Reveal>
        </div>

        <Reveal className="courses__bar" delay={0.1}>
          <div className="courses__meta">
            <span>Programme categories</span>
            <span aria-hidden="true">·</span>
            <span>Six pathways</span>
          </div>
          <div className="courses__tabs" role="tablist" aria-label="Programme categories">
            {programTabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`program-tab-${tab.id}`}
                aria-selected={active === index}
                aria-controls={`program-panel-${tab.id}`}
                tabIndex={active === index ? 0 : -1}
                className={`courses__tab${active === index ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="courses__grid" delay={0.12}>
          <div className="courses__panels" ref={panelsRef}>
            {programTabs.map((tab, index) => (
              <div
                key={tab.id}
                id={`program-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`program-tab-${tab.id}`}
                className="courses__panel"
                hidden={active !== index}
              >
                {tab.programs.map((name) => {
                  const program = programByName[name]
                  return (
                    <article className="course-card" key={name}>
                      <Link to="/academy" className="course-card__link">
                        <div className="course-card__media">
                          <Img
                            name={program.image}
                            alt={program.imageAlt}
                            sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 28vw"
                          />
                        </div>
                        <div className="course-card__body">
                          <h3>{program.name}</h3>
                          <p>{program.copy}</p>
                          <span className="course-card__more">
                            View more
                            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </article>
                  )
                })}
              </div>
            ))}
          </div>

          <aside className="courses__feature">
            <div className="courses__feature-media">
              <Img
                name="academy-online"
                alt="An online learning session viewed on a laptop at a desk"
                sizes="(max-width: 1100px) 90vw, 28vw"
              />
            </div>
            <div className="courses__feature-body on-dark">
              <span className="tag tag--light">Flexible learning</span>
              <Button to="/academy" variant="light">
                Explore Academy
              </Button>
            </div>
          </aside>
        </Reveal>

        <Reveal as="p" className="courses__disclaimer note" delay={0.1}>
          Learning mode, attendance, examinations and credit acceptance depend on the selected
          programme and receiving university.
        </Reveal>
      </div>
    </section>
  )
}
