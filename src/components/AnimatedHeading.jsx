import { createElement, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../utils/motion'

/**
 * Editorial heading with masked line reveals. Lines are supplied explicitly so
 * typography can be art-directed instead of relying on auto-wrap. Highlighted
 * words (<Mark>) draw their gold stroke once the lines are in place.
 */
export default function AnimatedHeading({
  as = 'h2',
  lines = [],
  trigger = 'scroll',
  delay = 0,
  className = '',
  id,
  ...rest
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const inner = element.querySelectorAll('.line-inner')
    const markDrawn = () => element.classList.add('is-drawn')

    if (!inner.length || prefersReducedMotion()) {
      gsap.set(inner, { clearProps: 'transform,opacity' })
      markDrawn()
      return undefined
    }

    let revealed = false
    let observer
    let tween
    let rafId = 0

    const reveal = () => {
      if (revealed) return
      revealed = true
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafId)
      tween = gsap.fromTo(
        inner,
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          delay,
          clearProps: 'transform,opacity',
          onStart: markDrawn,
        },
      )
    }

    const checkPosition = () => {
      if (revealed) return
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.94) {
        reveal()
      }
    }

    const onScroll = () => {
      if (revealed || rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        checkPosition()
      })
    }

    if (trigger === 'load' || element.getBoundingClientRect().top <= window.innerHeight * 0.94) {
      reveal()
      return () => {
        tween?.kill()
        markDrawn()
      }
    }

    gsap.set(inner, { yPercent: 108, opacity: 0 })

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.94) {
            reveal()
            break
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -24px 0px' },
    )
    observer.observe(element)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafId)
      tween?.kill()
      gsap.set(inner, { clearProps: 'transform,opacity' })
      markDrawn()
    }
  }, [trigger, delay])

  return createElement(
    as,
    { ref, className: className || undefined, id, 'data-draw': '', ...rest },
    lines.map((line, index) => (
      <span className="line-mask" key={index}>
        <span className="line-inner">
          {line}
          {' '}
        </span>
      </span>
    )),
  )
}
