import { createElement, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../utils/motion'

/**
 * Editorial heading with masked line reveals. Lines are supplied explicitly so
 * typography can be art-directed per breakpoint instead of relying on auto-wrap.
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
    if (!inner.length) return undefined

    if (prefersReducedMotion()) {
      gsap.set(inner, { clearProps: 'transform,opacity' })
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
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          stagger: 0.06,
          delay,
          clearProps: 'transform,opacity',
        },
      )
    }

    const checkPosition = () => {
      if (revealed) return
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.96) {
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

    if (trigger === 'load') {
      reveal()
      return () => tween?.kill()
    }

    if (element.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      reveal()
      return () => tween?.kill()
    }

    gsap.set(inner, { yPercent: 105, opacity: 0 })

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
            reveal()
            break
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -16px 0px' },
    )
    observer.observe(element)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafId)
      tween?.kill()
      gsap.set(inner, { clearProps: 'transform,opacity' })
    }
  }, [trigger, delay])

  return createElement(
    as,
    { ref, className: className || undefined, id, ...rest },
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
