import { Suspense, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollFx from './ScrollFx'
import FloatingActions from './FloatingActions'
import ContactModal from './ContactModal'
import { useLenis } from '../hooks/useSmoothScroll'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../utils/motion'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mainRef = useRef(null)
  const lenisRef = useLenis()

  useLayoutEffect(() => {
    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }

    const main = mainRef.current
    if (!main || prefersReducedMotion()) {
      ScrollTrigger.refresh()
      return undefined
    }

    const tween = gsap.fromTo(
      main,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' },
    )

    ScrollTrigger.refresh()

    return () => {
      tween.kill()
      gsap.set(main, { clearProps: 'transform,opacity' })
    }
  }, [pathname, lenisRef])

  return (
    <>
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} className={isHome ? 'site-main' : 'site-main inner-page'}>
        <Suspense fallback={<div className="page-fallback" aria-hidden="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <ScrollFx />
      <FloatingActions />
      <ContactModal />
      <Footer home={isHome} />
    </>
  )
}
