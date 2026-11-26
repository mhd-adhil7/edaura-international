import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import AnimatedHeading from '../AnimatedHeading'
import Img from '../Img'
import Reveal from '../Reveal'
import { testimonials } from '../../data/site'
import { gsap, prefersReducedMotion } from '../../utils/motion'

export default function TestimonialSlider() {
  const [active, setActive] = useState(0)
  const quoteRef = useRef(null)
  const pointerStart = useRef(null)
  const total = testimonials.length
  const item = testimonials[active]

  useEffect(() => {
    const element = quoteRef.current
    if (!element || prefersReducedMotion()) return undefined
    const context = gsap.context(() => {
      gsap.fromTo(
        element.children,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.05 },
      )
    }, element)
    return () => context.revert()
  }, [active])

  const next = () => setActive((value) => (value + 1) % total)
  const previous = () => setActive((value) => (value - 1 + total) % total)

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      previous()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    }
  }

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="testimonials__head">
          <div>
            <Reveal as="p" className="eyebrow">Student stories</Reveal>
            <AnimatedHeading
              as="h2"
              id="testimonials-title"
              className="h-lg"
              lines={[
                <>In Their</>,
                <>
                  Own <span className="serif gold">Words.</span>
                </>,
              ]}
            />
          </div>
          <Reveal as="span" className="tag tag--gold" delay={0.08}>
            Placeholder — awaiting approval
          </Reveal>
        </div>

        <div
          className="testimonial"
          role="region"
          aria-roledescription="carousel"
          aria-label="Student stories"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            pointerStart.current = event.clientX
          }}
          onPointerUp={(event) => {
            if (pointerStart.current === null) return
            const delta = event.clientX - pointerStart.current
            pointerStart.current = null
            if (Math.abs(delta) > 45) {
              if (delta < 0) next()
              else previous()
            }
          }}
          onPointerCancel={() => {
            pointerStart.current = null
          }}
        >
          <div className="testimonial__copy" ref={quoteRef} key={`copy-${active}`}>
            <span className="testimonial__mark" aria-hidden="true">
              “
            </span>
            <blockquote>{item.quote}</blockquote>
            <div className="testimonial__person">
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
            </div>
            <span className="testimonial__status">Awaiting verified student story</span>
          </div>

          <div className="testimonial__media" key={`media-${active}`}>
            <Img
              name={item.image}
              alt="Representative portrait used as a placeholder for an approved student story"
              sizes="(max-width: 768px) 82vw, 30vw"
            />
            <span className="testimonial__media-tag">Representative image</span>
          </div>
        </div>

        <div className="testimonial__bar">
          <div className="testimonial__dots" role="tablist" aria-label="Choose a story">
            {testimonials.map((story, index) => (
              <button
                key={story.name}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show ${story.name}`}
                className={`testimonial__dot${index === active ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <div className="testimonial__nav">
            <span className="testimonial__count">
              {active + 1} / {total}
            </span>
            <button type="button" onClick={previous} aria-label="Previous story">
              <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next story">
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
