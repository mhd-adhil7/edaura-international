import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../utils/motion'

/**
 * Page-wide editorial motion: subtle photographic drift, clip reveals and
 * hairline growth. Elements opt in via data-parallax, data-reveal-clip, or data-grow.
 */
export default function ScrollFx() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined

    const isCompactViewport = window.innerWidth <= 768

    const context = gsap.context(() => {
      if (!isCompactViewport) {
        gsap.utils.toArray('[data-parallax]').forEach((frame) => {
          const image = frame.querySelector('img')
          if (!image) return

          gsap.fromTo(
            image,
            { yPercent: -2.2, scale: 1.035 },
            {
              yPercent: 2.2,
              scale: 1.035,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })
      }

      gsap.utils.toArray('[data-reveal-clip]').forEach((frame) => {
        if (frame.getBoundingClientRect().top <= window.innerHeight * 0.95) return
        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 0 0 0)', opacity: 0.6 },
          {
            clipPath: 'inset(0% 0 0 0)',
            opacity: 1,
            duration: 0.82,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: frame,
              start: 'top 92%',
              once: true,
            },
          },
        )
      })

      gsap.utils.toArray('[data-grow]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: rule,
              start: 'top 94%',
              once: true,
            },
          },
        )
      })
    })

    const frameId = window.requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      window.cancelAnimationFrame(frameId)
      context.revert()
    }
  }, [pathname])

  return null
}
