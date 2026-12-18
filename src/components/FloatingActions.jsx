import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp, Mail, MessageSquareText, PenLine, X } from 'lucide-react'
import { contactChannels } from '../data/site'
import { useContactModal } from '../context/ContactModalContext'
import { useLenis } from '../hooks/useSmoothScroll'
import { prefersReducedMotion } from '../utils/motion'

const SCROLL_THRESHOLD = 320

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.1-1.34a9.97 9.97 0 0 0 4.94 1.3h.01c5.52 0 10-4.49 10-10.02A9.96 9.96 0 0 0 19.12 4.9 9.93 9.93 0 0 0 12.04 2Zm5.82 14.2c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07s.76-2.18 1.03-2.48c.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  )
}

/**
 * Floating support cluster: a "Chat with us" launcher that opens quick contact
 * options, and a back-to-top control. Sits bottom-right, clear of content.
 */
export default function FloatingActions() {
  const { pathname } = useLocation()
  const lenisRef = useLenis()
  const { openContactModal, isOpen: modalOpen } = useContactModal()
  const [showTop, setShowTop] = useState(false)
  // The panel belongs to the page it was opened on; navigating or opening the
  // contact form closes it without an extra state sync.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname && !modalOpen
  const rootRef = useRef(null)
  const launcherRef = useRef(null)

  useEffect(() => {
    const syncScroll = () => setShowTop((window.scrollY || 0) > SCROLL_THRESHOLD)
    window.addEventListener('scroll', syncScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpenOn(null)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenOn(null)
        launcherRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleBackToTop = () => {
    const immediate = prefersReducedMotion()
    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(0, immediate ? { immediate: true } : undefined)
      return
    }
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
  }

  const openForm = () => {
    setOpenOn(null)
    openContactModal({ triggerEl: launcherRef.current })
  }

  const whatsappUrl = contactChannels.whatsappUrl?.trim()
  const emailAddress = contactChannels.email?.trim()

  return (
    <div className={`fab${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        onClick={handleBackToTop}
        className={`fab__top${showTop ? ' is-visible' : ''}`}
        aria-label="Back to Top"
        aria-hidden={!showTop || undefined}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={19} strokeWidth={1.8} aria-hidden="true" />
        <span className="fab__tip" aria-hidden="true">Back to Top</span>
      </button>

      <div className="fab__support">
        <div id="fab-panel" className="fab__panel" inert={!open || undefined}>
          <p className="fab__panel-title">Get in touch</p>
          <ul>
            <li>
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <span className="fab__option-icon fab__option-icon--wa">
                    <WhatsAppIcon />
                  </span>
                  WhatsApp
                </a>
              ) : (
                <button type="button" onClick={openForm} aria-label="WhatsApp — open contact form">
                  <span className="fab__option-icon fab__option-icon--wa">
                    <WhatsAppIcon />
                  </span>
                  WhatsApp
                </button>
              )}
            </li>
            <li>
              {emailAddress ? (
                <a href={`mailto:${emailAddress}`} aria-label="Email">
                  <span className="fab__option-icon">
                    <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  Email
                </a>
              ) : (
                <button type="button" onClick={openForm} aria-label="Email — open contact form">
                  <span className="fab__option-icon">
                    <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  Email
                </button>
              )}
            </li>
            <li>
              <button type="button" onClick={openForm}>
                <span className="fab__option-icon">
                  <PenLine size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                Contact form
              </button>
            </li>
          </ul>
        </div>

        <button
          ref={launcherRef}
          type="button"
          className="fab__launcher"
          aria-expanded={open}
          aria-controls="fab-panel"
          aria-label={open ? 'Close contact options' : 'Chat with us'}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span className="fab__launcher-icon" aria-hidden="true">
            {open ? (
              <X size={20} strokeWidth={1.8} />
            ) : (
              <MessageSquareText size={20} strokeWidth={1.7} />
            )}
          </span>
          <span className="fab__launcher-label">Chat with us</span>
        </button>
      </div>
    </div>
  )
}
