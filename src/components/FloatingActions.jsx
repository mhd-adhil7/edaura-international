import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp, Mail } from 'lucide-react'
import { contactChannels } from '../data/site'
import { useContactModal } from '../context/ContactModalContext'
import { useLenis } from '../hooks/useSmoothScroll'
import { prefersReducedMotion } from '../utils/motion'

const SCROLL_THRESHOLD = 320

function WhatsAppIcon() {
  return (
    <svg
      className="fab-btn__icon fab-btn__icon--wa"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.1-1.34a9.97 9.97 0 0 0 4.94 1.3h.01c5.52 0 10-4.49 10-10.02A9.96 9.96 0 0 0 19.12 4.9 9.93 9.93 0 0 0 12.04 2Zm5.82 14.2c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  )
}

/** Floating right-side quick contact and back-to-top toolbar. */
export default function FloatingActions() {
  const { pathname } = useLocation()
  const lenisRef = useLenis()
  const { openContactModal } = useContactModal()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const syncScroll = () => {
      const y = window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop ?? 0
      setShowTop(y > SCROLL_THRESHOLD)
    }

    syncScroll()
    window.addEventListener('scroll', syncScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncScroll)
  }, [pathname])

  const scrollToTarget = (target) => {
    const immediate = prefersReducedMotion()
    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(target, immediate ? { immediate: true } : undefined)
      return
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
    } else {
      target?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
    }
  }

  const handleBackToTop = () => {
    scrollToTarget(0)
  }

  const whatsappUrl = contactChannels.whatsappUrl?.trim()
  const emailAddress = contactChannels.email?.trim()
  const isHome = pathname === '/'

  return (
    <nav className="fab-toolbar" aria-label="Quick contact and scroll actions">
      {isHome ? (
        <>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fab-btn fab-btn--whatsapp"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
              <span className="fab-tooltip" aria-hidden="true">WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
              className="fab-btn fab-btn--whatsapp"
              aria-label="WhatsApp — open contact form"
            >
              <WhatsAppIcon />
              <span className="fab-tooltip" aria-hidden="true">WhatsApp</span>
            </button>
          )}

          {emailAddress ? (
            <a
              href={`mailto:${emailAddress}`}
              className="fab-btn fab-btn--email"
              aria-label="Email"
            >
              <Mail className="fab-btn__icon" size={21} strokeWidth={1.75} aria-hidden="true" />
              <span className="fab-tooltip" aria-hidden="true">Email</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
              className="fab-btn fab-btn--email"
              aria-label="Email — open contact form"
            >
              <Mail className="fab-btn__icon" size={21} strokeWidth={1.75} aria-hidden="true" />
              <span className="fab-tooltip" aria-hidden="true">Email</span>
            </button>
          )}
        </>
      ) : null}

      <button
        type="button"
        onClick={handleBackToTop}
        className={`fab-btn fab-btn--top${showTop ? ' is-visible' : ''}`}
        aria-label="Back to Top"
        aria-hidden={!showTop || undefined}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp className="fab-btn__icon" size={21} strokeWidth={1.85} aria-hidden="true" />
        <span className="fab-tooltip" aria-hidden="true">Back to Top</span>
      </button>
    </nav>
  )
}
