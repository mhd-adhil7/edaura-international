import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../utils/motion'

export default function Counter({ value, suffix = '', separator = false, plain = false, duration = 1.9 }) {
  const ref = useRef(null)
  const finalLabel = `${separator ? value.toLocaleString('en-US') : value}${suffix}`

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return undefined

    const format = (current) =>
      separator ? Math.round(current).toLocaleString('en-US') : String(Math.round(current))

    element.textContent = format(0)

    const context = gsap.context(() => {
      const state = { value: 0 }
      gsap.to(state, {
        value,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          element.textContent = format(state.value)
        },
        onComplete: () => {
          element.textContent = separator ? value.toLocaleString('en-US') : String(value)
        },
      })
    }, element)

    return () => context.revert()
  }, [value, separator, duration])

  return (
    <span className="counter" aria-label={finalLabel}>
      <span ref={ref} aria-hidden="true">
        {separator ? value.toLocaleString('en-US') : value}
      </span>
      {suffix ? (
        <span className="counter__suffix" aria-hidden="true">
          {suffix}
        </span>
      ) : null}
      {plain ? null : null}
    </span>
  )
}
