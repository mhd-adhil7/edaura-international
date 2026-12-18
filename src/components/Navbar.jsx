import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Logo from './Logo'
import { Button } from './Buttons'
import { allLinks, navLinks, secondaryLinks } from '../data/site'
import { useLenis } from '../hooks/useSmoothScroll'
import { useContactModal } from '../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../utils/motion'

// The mobile menu keeps its original short labels (allLinks), with the
// dropdown descriptions alongside.
const mobileSecondaryLinks = allLinks
  .filter((link) => !navLinks.some((primary) => primary.to === link.to))
  .map((link) => ({
    ...link,
    description: secondaryLinks.find((item) => item.to === link.to)?.description,
  }))

export default function Navbar() {
  const { pathname } = useLocation()
  const lenisRef = useLenis()
  const { openContactModal } = useContactModal()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)
  const moreButtonRef = useRef(null)
  const closeTimer = useRef(0)
  const hoverOpenedAt = useRef(0)
  const firstRender = useRef(true)
  const previousFocus = useRef(null)

  const isSecondaryActive = secondaryLinks.some((link) => link.to === pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setMoreOpen(false)
  }, [pathname])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const openMore = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    hoverOpenedAt.current = Date.now()
    setMoreOpen(true)
  }, [])

  // A click that lands just after hover opened the menu (mouse, or a tap that
  // fires mouseenter first) keeps it open instead of toggling it shut.
  const toggleMore = useCallback(() => {
    const justOpenedByHover = Date.now() - hoverOpenedAt.current < 800
    setMoreOpen((value) => (value && justOpenedByHover ? true : !value))
  }, [])

  const closeMoreSoon = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMoreOpen(false), 140)
  }, [])

  // Body scroll lock and focus return for the mobile drawer.
  useEffect(() => {
    const lenis = lenisRef?.current
    document.body.classList.toggle('menu-open', menuOpen)

    if (menuOpen) {
      previousFocus.current = document.activeElement
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else if (!document.body.classList.contains('modal-open')) {
      lenis?.start()
      document.body.style.overflow = ''
      if (!firstRender.current && previousFocus.current) {
        previousFocus.current.focus?.()
      }
    }

    return () => {
      document.body.classList.remove('menu-open')
      if (!document.body.classList.contains('modal-open')) {
        document.body.style.overflow = ''
      }
    }
  }, [menuOpen, lenisRef])

  // Drawer open/close motion.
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
      if (menuOpen) menu.querySelector('.mobile-menu__link')?.focus()
      return undefined
    }

    const context = gsap.context(() => {
      const links = menu.querySelectorAll('.mobile-menu__item')
      const foot = menu.querySelectorAll('.mobile-menu__foot > *')

      if (menuOpen) {
        gsap.set(menu, { visibility: 'visible' })
        gsap
          .timeline()
          .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power4.inOut' })
          .fromTo(
            links,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.045 },
            '-=0.3',
          )
          .fromTo(
            foot,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.06 },
            '-=0.3',
          )
        window.setTimeout(() => menu.querySelector('.mobile-menu__link')?.focus(), 220)
      } else {
        gsap.to(menu, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.5,
          ease: 'power3.inOut',
          onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
        })
      }
    }, menu)

    return () => context.revert()
  }, [menuOpen])

  // Focus trap and Escape for the drawer.
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [
        toggleRef.current,
        ...(menuRef.current?.querySelectorAll('a[href], button:not([disabled])') ?? []),
      ].filter(Boolean)
      if (!focusable.length) return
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

  // Desktop dropdown: outside click and Escape.
  useEffect(() => {
    if (!moreOpen) return undefined
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMoreOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMoreOpen(false)
        moreButtonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [moreOpen])

  const headerClasses = [
    'site-header',
    scrolled ? 'is-scrolled' : '',
    menuOpen ? 'is-menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header ref={headerRef} className={headerClasses}>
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
              onMouseEnter={openMore}
              onMouseLeave={closeMoreSoon}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setMoreOpen(false)
              }}
            >
              <button
                ref={moreButtonRef}
                type="button"
                className={`nav-link nav-link--toggle${isSecondaryActive ? ' is-active' : ''}${moreOpen ? ' is-open' : ''}`}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                aria-controls="more-menu"
                onClick={toggleMore}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    setMoreOpen(true)
                    window.requestAnimationFrame(() =>
                      document.querySelector('#more-menu a')?.focus(),
                    )
                  }
                }}
              >
                More
                <ChevronDown className="nav-link__chevron" size={15} strokeWidth={1.8} aria-hidden="true" />
              </button>

              <div id="more-menu" className={`nav-dropdown${moreOpen ? ' is-open' : ''}`}>
                <ul className="nav-dropdown__list">
                  {secondaryLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className={pathname === link.to ? 'is-active' : undefined}
                        aria-current={pathname === link.to ? 'page' : undefined}
                        tabIndex={moreOpen ? 0 : -1}
                        onClick={() => setMoreOpen(false)}
                      >
                        <span className="nav-dropdown__label">{link.label}</span>
                        <span className="nav-dropdown__desc">{link.description}</span>
                        <ArrowUpRight
                          className="nav-dropdown__arrow"
                          size={16}
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          <div className="site-header__actions">
            <Button
              size="sm"
              className="site-header__cta"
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
              onClick={() => {
                if (!menuOpen) setMobileMoreOpen(isSecondaryActive)
                setMenuOpen(!menuOpen)
              }}
            >
              <span className="menu-toggle__lines" aria-hidden="true">
                <span />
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
        data-lenis-prevent
      >
        <div className="container mobile-menu__inner">
          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            <ul>
              {navLinks.map((link, index) => (
                <li className="mobile-menu__item" key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => `mobile-menu__link${isActive ? ' is-active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="mobile-menu__num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="mobile-menu__item">
                <button
                  type="button"
                  className={`mobile-menu__link mobile-menu__link--toggle${isSecondaryActive ? ' is-active' : ''}`}
                  aria-expanded={mobileMoreOpen}
                  aria-controls="mobile-more"
                  onClick={() => setMobileMoreOpen((value) => !value)}
                >
                  <span className="mobile-menu__num" aria-hidden="true">
                    {String(navLinks.length + 1).padStart(2, '0')}
                  </span>
                  More
                  <ChevronDown className="mobile-menu__chevron" size={22} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <div id="mobile-more" className={`mobile-menu__sub${mobileMoreOpen ? ' is-open' : ''}`}>
                  <ul inert={!mobileMoreOpen || undefined}>
                    {mobileSecondaryLinks.map((link) => (
                      <li key={link.to}>
                        <NavLink
                          to={link.to}
                          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
                          onClick={() => setMenuOpen(false)}
                        >
                          <span>{link.label}</span>
                          {link.description ? <small>{link.description}</small> : null}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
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
      </div>
    </>
  )
}
