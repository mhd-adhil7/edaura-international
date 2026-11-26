import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import Logo from './Logo'
import { contactPlaceholders } from '../data/site'
import { company } from '../data/approved'
import { useContactModal } from '../context/ContactModalContext'
import { gsap, prefersReducedMotion } from '../utils/motion'

const explore = [
  { label: 'Home', to: '/' },
  { label: 'About Edaura', to: '/about' },
  { label: 'Study Abroad', to: '/study-abroad' },
  { label: 'Edaura Academy', to: '/academy' },
  { label: 'Edaura Plus', to: '/edaura-plus' },
]

const more = [
  { label: 'Credit Transfer', to: '/credit-transfer' },
  { label: 'University Associations', to: '/universities' },
  { label: 'Student Stories', to: '/stories' },
]

export default function Footer({ home = false }) {
  const ref = useRef(null)
  const { openContactModal } = useContactModal()

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return undefined

    const revealTargets = element.querySelectorAll('.footer-reveal')
    const wordmark = element.querySelector('.footer-wordmark')
    let revealed = false
    let observer
    let tweens = []

    const reveal = () => {
      if (revealed) return
      revealed = true
      observer?.disconnect()
      tweens.push(
        gsap.fromTo(
          revealTargets,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, ease: 'power3.out', stagger: 0.05, clearProps: 'transform' },
        ),
      )
      if (wordmark) {
        tweens.push(
          gsap.fromTo(
            wordmark,
            { yPercent: 22, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', clearProps: 'transform' },
          ),
        )
      }
    }

    if (element.getBoundingClientRect().top <= window.innerHeight * 0.98) {
      reveal()
      return () => tweens.forEach((t) => t.kill())
    }

    gsap.set(revealTargets, { y: 18, opacity: 0 })
    if (wordmark) gsap.set(wordmark, { yPercent: 22, opacity: 0 })

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) reveal()
      },
      { threshold: 0.01 },
    )
    observer.observe(element)

    return () => {
      observer?.disconnect()
      tweens.forEach((t) => t.kill())
      gsap.set(revealTargets, { clearProps: 'transform,opacity' })
      if (wordmark) gsap.set(wordmark, { clearProps: 'transform,opacity' })
    }
  }, [])

  return (
    <footer className={`site-footer${home ? '' : ' site-footer--inner'}`} ref={ref}>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand footer-reveal">
            <Logo light asLink />
            <p className="serif">
              {home ? 'Global education. Grounded support.' : company.tagline}
            </p>
            <p>
              {home
                ? 'Edaura International connects students and working professionals with education opportunities and practical support through three dedicated brands.'
                : company.overview}
            </p>
            <span className="tag tag--light">India · UAE</span>
          </div>

          <nav className="footer-col footer-reveal" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul>
              {explore.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col footer-reveal" aria-labelledby="footer-more">
            <h2 id="footer-more">More</h2>
            <ul>
              {more.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="footer-contact-btn"
                  onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </nav>

          <div className="footer-col footer-reveal">
            <h2>Get in touch</h2>
            {home ? (
              <>
                <div className="footer-contact">
                  <span className="footer-contact__item">
                    <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                    {contactPlaceholders.email}
                  </span>
                  <span className="footer-contact__item">
                    <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
                    {contactPlaceholders.phone}
                  </span>
                  <span className="footer-contact__item">
                    <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
                    {contactPlaceholders.address}
                  </span>
                  <span className="footer-contact__item">
                    <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                    {contactPlaceholders.hours}
                  </span>
                </div>
                <div className="footer-social" aria-label="Social profiles pending approval">
                  <span>Instagram — soon</span>
                  <span>LinkedIn — soon</span>
                  <span>Facebook — soon</span>
                </div>
              </>
            ) : (
              <div className="footer-contact footer-contact--inner">
                <p>Enquiries are handled through the contact form.</p>
                <button
                  type="button"
                  className="footer-contact-btn"
                  onClick={(event) => openContactModal({ triggerEl: event.currentTarget })}
                >
                  Contact Edaura
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Edaura International. All rights reserved.</p>
          <div className="footer-bottom__right">
            <span>Established 2023</span>
            <span>India · UAE</span>
            {home ? (
              <>
                <span className="is-placeholder">Privacy — pending</span>
                <span className="is-placeholder">Terms — pending</span>
              </>
            ) : null}
          </div>
        </div>

        {home ? null : <p className="footer-disclaimer">{company.imageDisclaimer}</p>}

        <div className="footer-wordmark" aria-hidden="true">
          EDAURA<span>.</span>
        </div>
      </div>
    </footer>
  )
}
