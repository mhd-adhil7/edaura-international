import { useLayoutEffect, useRef } from 'react'
import Img from './Img'
import { gsap, prefersReducedMotion } from '../utils/motion'

/**
 * Decorative row of photographs that travels horizontally with scroll.
 * Purely visual: hidden from assistive technology.
 */
export default function ImageStrip({ images = [], className = '' }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return undefined
    const track = root.querySelector('.image-strip__track')
    const context = gsap.context(() => {
      gsap.fromTo(
        track,
        { xPercent: 0 },
        {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    }, root)
    return () => context.revert()
  }, [])

  return (
    <div className={`image-strip${className ? ` ${className}` : ''}`} ref={ref} aria-hidden="true">
      <div className="image-strip__track">
        {images.map((name, index) => (
          <div className={`image-strip__item image-strip__item--${index % 3}`} key={`${name}-${index}`}>
            <Img name={name} alt="" sizes="(max-width: 768px) 60vw, 28vw" />
          </div>
        ))}
      </div>
    </div>
  )
}
