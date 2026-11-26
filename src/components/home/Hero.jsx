import { useLayoutEffect, useRef } from 'react'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import { useContactModal } from '../../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../../utils/motion'

export default function Hero() {
  const ref = useRef(null)
  const { openContactModal } = useContactModal()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      timeline
        .from('[data-hero="eyebrow"]', { y: 12, opacity: 0, duration: 0.55 })
        .from('[data-hero="lead"]', { y: 18, opacity: 0, duration: 0.65 }, '-=0.25')
        .from('[data-hero="actions"]', { y: 18, opacity: 0, duration: 0.65 }, '-=0.4')
        .from('[data-hero="trust"]', { y: 12, opacity: 0, duration: 0.55 }, '-=0.4')
        .fromTo(
          '.hero__main',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'expo.inOut' },
          0.1,
        )
        .fromTo(
          '.hero__main img',
          { scale: 1.08 },
          { scale: 1, duration: 1.2, ease: 'expo.out' },
          0.1,
        )
        .fromTo(
          '.hero__inset',
          { clipPath: 'inset(100% 0 0 0)' },
          { clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'expo.inOut' },
          0.45,
        )
        .from('.hero__stat', { y: 16, opacity: 0, duration: 0.6 }, 0.65)
        .from('.hero__scroll', { opacity: 0, duration: 0.5 }, 0.8)

      gsap.to('.hero__main img', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      })
    }, root)

    return () => context.revert()
  }, [])

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__eyebrow" data-hero="eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            <span>International Education Group</span>
            <span className="hero__locations">
              India <span aria-hidden="true">|</span> UAE
            </span>
          </div>

          <AnimatedHeading
            as="h1"
            id="hero-title"
            className="hero__title display"
            trigger="load"
            delay={0.08}
            lines={[
              <>Your Future</>,
              <>Has No</>,
              <>
                <span className="serif gold">Borders.</span>
              </>,
            ]}
          />

          <p className="hero__lead lead" data-hero="lead">
            Discover global education opportunities, flexible learning pathways and dedicated
            student support with Edaura International.
          </p>

          <div className="hero__actions" data-hero="actions">
            <Button to="/study-abroad">Explore Opportunities</Button>
            <Button
              variant="ghost"
              onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
            >
              Book a Consultation
            </Button>
          </div>

          <div className="hero__trust" data-hero="trust">
            <span>Overseas education</span>
            <span>Flexible learning</span>
            <span>Student assistance</span>
          </div>
        </div>

        <div className="hero__media">
          <span className="hero__frame" aria-hidden="true" />
          <figure className="hero__main">
            <Img
              name="hero-students"
              alt="Students reading together on a university campus lawn"
              priority
              sizes="(max-width: 1024px) 88vw, 44vw"
            />
            <figcaption>
              <span>India · UAE</span>
              <span>Guidance that travels with you</span>
            </figcaption>
          </figure>

          <figure className="hero__inset">
            <Img
              name="hero-portrait"
              alt="A student wearing a backpack on campus"
              priority
              sizes="(max-width: 768px) 34vw, 18vw"
            />
          </figure>

          <div className="hero__stat">
            <span className="hero__stat-label">2025–2026</span>
            <strong>
              2,000<span>+</span>
            </strong>
            <span className="hero__stat-caption">enrolments</span>
          </div>

          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-line" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </div>

      <div className="container hero__foot">
        <span>India · UAE</span>
        <span className="hero__foot-center">Global education, thoughtfully guided.</span>
        <span>Est. 2023</span>
      </div>
    </section>
  )
}
