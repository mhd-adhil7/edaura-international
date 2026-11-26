import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import Logo from './Logo'
import { Button } from './Buttons'
import { allLinks, navLinks, secondaryLinks } from '../data/site'
import { useLenis } from '../hooks/useSmoothScroll'
import { useContactModal } from '../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../utils/motion'

export default function Navbar() {
  const { pathname } = useLocation()
  const lenisRef = useLenis()
  const { openContactModal } = useContactModal()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const firstRender = useRef(true)
  const previousFocus = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => {
    const lenis = lenisRef?.current
    document.body.classList.toggle('menu-open', menuOpen)

    if (menuOpen) {
      previousFocus.current = document.activeElement
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      if (!document.body.classList.contains('modal-open')) {
        lenis?.start()
        document.body.style.overflow = ''
        if (!firstRender.current && previousFocus.current) {
          previousFocus.current.focus?.()
        }
      }
    }

    return () => {
      document.body.classList.remove('menu-open')
      if (!document.body.classList.contains('modal-open')) {
        document.body.style.overflow = ''
      }
    }
  }, [menuOpen, lenisRef])

  useLayoutEffect(() => {
    const menu = menuRef.current
    if (!menu) return undefined

    if (firstRender.current) {
      firstRender.current = false
      return undefined
    }

    if (prefersReducedMotion()) {
      gsap.set(menu, {
        visibility: menuOpen ? 'visible' : 'hidden',
        clipPath: menuOpen ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
      })
      return undefined
    }

    const context = gsap.context(() => {
      const links = menu.querySelectorAll('.mobile-menu__link')
      const foot = menu.querySelectorAll('.mobile-menu__foot > *')

      if (menuOpen) {
        gsap.set(menu, { visibility: 'visible' })
        const timeline = gsap.timeline()
        timeline
          .to(menu, {
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.5,
            ease: 'power4.inOut',
          })
          .fromTo(
            links,
            { yPercent: 35, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.42,
              ease: 'power3.out',
              stagger: 0.025,
            },
            '-=0.28',
          )
          .fromTo(
            foot,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', stagger: 0.05 },
            '-=0.25',
          )
        window.setTimeout(() => {
          menu.querySelector('.mobile-menu__link')?.focus()
        }, 180)
      } else {
        gsap.to(menu, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.48,
          ease: 'power3.inOut',
          onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
        })
      }
    }, menu)

    return () => context.revert()
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = menuRef.current?.querySelectorAll(
        'a[href], button:not([disabled])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!moreOpen) return undefined
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMoreOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [moreOpen])

  const isSecondaryActive = secondaryLinks.some((link) => link.to === pathname)

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}
      >
        <div className="container site-header__inner">
          <Logo light={menuOpen} />

          <nav className="site-nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
            <div
              className="nav-item"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setMoreOpen(false)
              }}
            >
              <button
                type="button"
                className={`nav-toggle-menu${isSecondaryActive ? ' is-active' : ''}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="more-menu"
                onClick={() => setMoreOpen((value) => !value)}
              >
                More
                <ChevronDown size={13} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <div
                id="more-menu"
                className={`nav-dropdown${moreOpen ? ' is-open' : ''}`}
                role="menu"
              >
                {secondaryLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                  >
                    <span className="nav-dropdown__label">{link.label}</span>
                    <span className="nav-dropdown__desc">{link.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="site-header__actions">
            <Button
              size="sm"
              onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
            >
              Contact Us
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="menu-toggle__lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen || undefined}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {allLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `mobile-menu__link${isActive ? ' is-active' : ''}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <Button
            variant="light"
            onClick={() => {
              setMenuOpen(false)
              openContactModal({ triggerEl: toggleRef.current })
            }}
          >
            {pathname === '/' ? 'Book a Consultation' : 'Contact Us'}
          </Button>
          <div className="mobile-menu__meta">
            <span>India</span>
            <span>UAE</span>
            <span>Est. 2023</span>
          </div>
        </div>
      </div>
    </>
  )
}
