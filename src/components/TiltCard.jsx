import { useLayoutEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReducedMotion } from '../utils/motion'

/**
 * Cursor-aware 3D tilt for feature cards. Disabled on touch devices and when
 * reduced motion is requested.
 */
export default function TiltCard({ children, className = '', strength = 4, ...rest }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion() || !isFinePointer()) return undefined

    const setRotationX = gsap.quickTo(element, 'rotationX', { duration: 0.55, ease: 'power3.out' })
    const setRotationY = gsap.quickTo(element, 'rotationY', { duration: 0.55, ease: 'power3.out' })

    const onMove = (event) => {
      const bounds = element.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      setRotationX(-y * strength)
      setRotationY(x * strength)
    }

    const onLeave = () => {
      setRotationX(0)
      setRotationY(0)
    }

    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)

    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [strength])

  return (
    <div ref={ref} className={className} style={{ transformStyle: 'preserve-3d' }} {...rest}>
      {children}
    </div>
  )
}
