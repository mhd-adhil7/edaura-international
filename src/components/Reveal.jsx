import { createElement, useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../utils/motion'

export default function Reveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  y = 18,
  once = true,
  ...rest
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined

    if (prefersReducedMotion()) {
      gsap.set(element, { clearProps: 'transform,opacity' })
      return undefined
    }

    let revealed = false
    let observer
    let tween
    let rafId = 0

    const reveal = () => {
      if (revealed) return
      revealed = true
      if (once) observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafId)
      element.classList.add('is-revealed')
      tween = gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          ease: 'power3.out',
          delay,
          clearProps: 'transform',
        },
      )
    }

    const checkPosition = () => {
      if (revealed) return
      if (element.getBoundingClientRect().top <= window.innerHeight * 0.97) {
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

    const rect = element.getBoundingClientRect()
    if (rect.top <= window.innerHeight * 0.97) {
      reveal()
      return () => tween?.kill()
    }

    gsap.set(element, { opacity: 0, y })

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.97) {
            reveal()
            break
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' },
    )
    observer.observe(element)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafId)
      tween?.kill()
      element.classList.add('is-revealed')
      gsap.set(element, { clearProps: 'transform,opacity' })
    }
  }, [delay, y, once])

  return createElement(
    as,
    { ref, className: className || undefined, 'data-reveal': '', ...rest },
    children,
  )
}
