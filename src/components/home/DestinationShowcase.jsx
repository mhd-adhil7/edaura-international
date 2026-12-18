import { useLayoutEffect, useRef } from 'react'
import { MessageSquareText } from 'lucide-react'
import AnimatedHeading from '../AnimatedHeading'
import { Button } from '../Buttons'
import Img from '../Img'
import Mark from '../Mark'
import Reveal from '../Reveal'
import { showcaseExtras, studySteps } from '../../data/site'
import { useContactModal } from '../../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../../utils/motion'

function StepCard({ step, index }) {
  return (
    <li className="showcase__item">
      <article className="showcase__card">
        <div className="showcase__card-media">
          <Img name={step.image} alt="" sizes="(max-width: 1023px) 76vw, 20vw" />
        </div>
        <span className="showcase__card-num">{String(index + 1).padStart(2, '0')}</span>
        <div className="showcase__card-body">
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
        </div>
      </article>
    </li>
  )
}

function ExtraCard({ image }) {
  return (
    <li className="showcase__item showcase__item--extra" aria-hidden="true">
      <div className="showcase__card showcase__card--extra">
        <div className="showcase__card-media">
          <Img name={image} alt="" sizes="20vw" />
        </div>
      </div>
    </li>
  )
}

/**
 * Study-abroad showcase: a deep navy band with two columns of floating image
 * cards that drift in opposite directions on scroll around a centred message.
 */
export default function DestinationShowcase() {
  const ref = useRef(null)
  const { openContactModal } = useContactModal()
  const [stepA, stepB, stepC, stepD] = studySteps

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return undefined

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray(root.querySelectorAll('.showcase__card'))
      const media = root.querySelectorAll('.showcase__card-media img')

      gsap.set(cards, { clipPath: 'inset(100% 0% 0% 0% round 28px)' })
      gsap.set(media, { scale: 1.22 })

      gsap
        .timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
        .to(cards, {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          duration: 1.1,
          ease: 'expo.inOut',
          stagger: { each: 0.1, from: 'center' },
        })
        .to(
          media,
          {
            scale: 1,
            duration: 1.6,
            ease: 'expo.out',
            stagger: { each: 0.1, from: 'center' },
            clearProps: 'transform',
          },
          0.15,
        )

      gsap.fromTo(
        '.showcase__track--left',
        { y: -70 },
        {
          y: 80,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
      gsap.fromTo(
        '.showcase__track--right',
        { y: 120 },
        {
          y: -160,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    })

    mm.add('(max-width: 1023px)', () => {
      gsap.from(root.querySelectorAll('.showcase__item:not(.showcase__item--extra)'), {
        x: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.querySelector('.showcase__cols'), start: 'top 88%', once: true },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="showcase" ref={ref} aria-labelledby="study-band-title">
      <div className="band band--navy showcase__band on-dark">
        <div className="showcase__center">
          <Reveal className="showcase__chip">
            <span className="tag tag--light">India · UAE</span>
            <p>Guidance from the first question to the first day.</p>
          </Reveal>

          <Reveal as="p" className="eyebrow eyebrow--light eyebrow--plain" delay={0.04}>
            Study abroad
          </Reveal>
          <AnimatedHeading
            as="h2"
            id="study-band-title"
            className="h-lg showcase__title"
            lines={[
              <>Explore the World.</>,
              <>
                Expand Your <Mark>Future.</Mark>
              </>,
            ]}
          />
          <Reveal as="p" className="showcase__lead" delay={0.08}>
            Edaura International helps students and families explore international higher
            education with clear information, considered shortlisting and support through every
            stage.
          </Reveal>

          <Reveal className="showcase__actions" delay={0.14}>
            <Button to="/study-abroad" variant="outline-light" icon={false}>
              Explore Study Abroad
            </Button>
            <button
              type="button"
              className="showcase__chat"
              onClick={(event) =>
                openContactModal({ subject: 'Study Abroad', triggerEl: event.currentTarget })
              }
            >
              <MessageSquareText size={18} strokeWidth={1.7} aria-hidden="true" />
              Talk to a Counsellor
            </button>
          </Reveal>

          <Reveal as="p" className="showcase__note" delay={0.18}>
            Destination options, eligibility and admission outcomes depend on your profile and the
            receiving institution. Edaura does not guarantee admission.
          </Reveal>
        </div>

        <div className="showcase__cols">
          <div className="showcase__col showcase__col--left">
            <ol className="showcase__track showcase__track--left" aria-label="Your study abroad journey, steps 1 and 2">
              <ExtraCard image={showcaseExtras.left[0]} />
              <StepCard step={stepA} index={0} />
              <StepCard step={stepB} index={1} />
              <ExtraCard image={showcaseExtras.left[1]} />
            </ol>
          </div>
          <div className="showcase__col showcase__col--right">
            <ol className="showcase__track showcase__track--right" start={3} aria-label="Your study abroad journey, steps 3 and 4">
              <ExtraCard image={showcaseExtras.right[0]} />
              <StepCard step={stepC} index={2} />
              <StepCard step={stepD} index={3} />
              <ExtraCard image={showcaseExtras.right[1]} />
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
