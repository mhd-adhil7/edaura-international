import { useLayoutEffect, useRef } from 'react'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Mark from '../Mark'
import { useContactModal } from '../../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../../utils/motion'

export default function Hero() {
  const ref = useRef(null)
  const { openContactModal } = useContactModal()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return undefined

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero="eyebrow"]', { y: 14, opacity: 0, duration: 0.6 })
        .from('[data-hero="lead"]', { y: 18, opacity: 0, duration: 0.7 }, 0.45)
        .from('[data-hero="actions"]', { y: 18, opacity: 0, duration: 0.7 }, 0.55)
        .from('[data-hero="trust"] > *', { y: 12, opacity: 0, duration: 0.55, stagger: 0.07 }, 0.65)
        .fromTo(
          '.hero__arch',
          { clipPath: 'inset(100% 0 0 0 round 999px 999px 32px 32px)' },
          { clipPath: 'inset(0% 0 0 0 round 999px 999px 32px 32px)', duration: 1.25, ease: 'expo.inOut' },
          0.1,
        )
        .fromTo('.hero__arch img', { scale: 1.14 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.1)
        .fromTo(
          '.hero__inset',
          { clipPath: 'inset(0 100% 0 0 round 24px)' },
          { clipPath: 'inset(0 0% 0 0 round 24px)', duration: 1, ease: 'expo.inOut' },
          0.6,
        )
        .from('.hero__chip', { y: 22, opacity: 0, duration: 0.7, stagger: 0.12 }, 0.95)
        .from('.hero__shape', { scale: 0.85, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.2)
        .from('.hero__foot > *', { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 }, 1)

      gsap.to('.hero__arch img', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
      gsap.to('.hero__inset', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
    }, root)

    return () => context.revert()
  }, [])

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <div className="hero__eyebrow" data-hero="eyebrow">
            <span className="hero__eyebrow-mark" aria-hidden="true" />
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
            delay={0.12}
            lines={[
              <>Your Future</>,
              <>Has No</>,
              <>
                <Mark>Borders.</Mark>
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

          <ul className="hero__trust" data-hero="trust">
            <li>Overseas education</li>
            <li>Flexible learning</li>
            <li>Student assistance</li>
          </ul>
        </div>

        <div className="hero__media">
          <span className="hero__shape" aria-hidden="true" />
          <figure className="hero__arch">
            <Img
              name="hero-students"
              alt="Students reading together on a university campus lawn"
              priority
              sizes="(max-width: 1024px) 80vw, 36vw"
            />
          </figure>

          <figure className="hero__inset">
            <Img
              name="hero-portrait"
              alt="A student wearing a backpack on campus"
              priority
              sizes="(max-width: 768px) 34vw, 16vw"
            />
          </figure>

          <div className="hero__chip hero__chip--stat">
            <span className="hero__chip-label">2025–2026</span>
            <strong>
              2,000<span>+</span>
            </strong>
            <span className="hero__chip-caption">enrolments</span>
          </div>

          <div className="hero__chip hero__chip--caption">
            <span className="dot" aria-hidden="true" />
            <span>
              <span className="hero__chip-label">India · UAE</span>
              <span className="hero__chip-text">Guidance that travels with you</span>
            </span>
          </div>

          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-line" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero__foot">
          <span>India · UAE</span>
          <span className="hero__foot-center">Global education, thoughtfully guided.</span>
          <span>Est. 2023</span>
        </div>
      </div>
    </section>
  )
}
