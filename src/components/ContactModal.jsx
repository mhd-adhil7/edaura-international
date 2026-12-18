import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { Button } from './Buttons'
import Mark from './Mark'
import { buildWhatsAppUrl, contactChannels, interestOptions } from '../data/site'
import { useContactModal } from '../context/ContactModalContext'
import { useLenis } from '../hooks/useSmoothScroll'
import dreamingSkylineImg from '../assets/Dreaming Beyond the Skyline.png'
import '../styles/contact-modal.css'

const emptyValues = {
  name: '',
  email: '',
  phone: '',
  interest: null,
  message: '',
}

function validate(values, selectedInterest) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  const trimmedPhone = values.phone.trim()
  if (!trimmedPhone || !/^[+()\d\s-]{7,20}$/.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!selectedInterest) {
    errors.interest = 'Please choose a subject.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please enter your message (at least 10 characters).'
  }

  return errors
}

function buildEnquiryMessage(values, subject) {
  return [
    'Hello Edaura International,',
    '',
    'I would like to make an enquiry.',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    values.message.trim(),
    '',
    'Thank you.',
  ].join('\n')
}

// Opens the chat in a new tab (WhatsApp Web on desktop, the app on mobile).
// If the browser blocks the new tab, the current tab goes to WhatsApp instead.
function openWhatsApp(url) {
  const win = window.open(url, '_blank')
  if (win) {
    win.opener = null
  } else {
    window.location.assign(url)
  }
}

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null || el.getClientRects().length > 0)
}

export default function ContactModal() {
  const { isOpen, initialSubject, triggerElRef, closeContactModal } = useContactModal()
  const lenisRef = useLenis()
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [whatsappLink, setWhatsappLink] = useState(null)
  const dialogRef = useRef(null)
  const nameInputRef = useRef(null)
  const statusRef = useRef(null)
  const wasOpenRef = useRef(false)

  const selectedInterest = values.interest ?? initialSubject

  const handleClose = useCallback(() => {
    setErrors({})
    setWhatsappLink(null)
    setValues((current) => ({ ...current, interest: null }))
    closeContactModal()
  }, [closeContactModal])

  useEffect(() => {
    const lenis = lenisRef?.current

    if (isOpen) {
      wasOpenRef.current = true
      document.body.classList.add('modal-open')
      lenis?.stop()
      document.body.style.overflow = 'hidden'
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          nameInputRef.current?.focus({ preventScroll: true })
        })
      })
      return () => {
        window.cancelAnimationFrame(frame)
      }
    }

    document.body.classList.remove('modal-open')
    if (!document.body.classList.contains('menu-open')) {
      lenis?.start()
      document.body.style.overflow = ''
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      const triggerEl = triggerElRef.current
      if (triggerEl && triggerEl.isConnected && triggerEl.offsetParent !== null) {
        triggerEl.focus({ preventScroll: true })
      }
    }

    return () => {
      document.body.classList.remove('modal-open')
      if (!document.body.classList.contains('menu-open')) {
        lenis?.start()
        document.body.style.overflow = ''
      }
    }
  }, [isOpen, lenisRef, triggerElRef])

  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
        return
      }

      if (event.key !== 'Tab') return
      const focusables = getFocusableElements(dialogRef.current)
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, handleClose])

  const updateField = (field) => (event) => {
    const nextValue = event.target.value
    setValues((current) => ({ ...current, [field]: nextValue }))
    setWhatsappLink(null)
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values, selectedInterest)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      setWhatsappLink(null)
      document.getElementById(`modal-contact-${firstError}`)?.focus()
      return
    }

    const url = buildWhatsAppUrl(buildEnquiryMessage(values, selectedInterest))
    openWhatsApp(url)

    // The details now live in WhatsApp; clear the form and keep a link back.
    setValues(emptyValues)
    setWhatsappLink(url)
    window.requestAnimationFrame(() => statusRef.current?.focus())
  }

  return (
    <div
      className={`contact-modal-backdrop${isOpen ? ' is-visible' : ''}`}
      aria-hidden={!isOpen}
      inert={!isOpen || undefined}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
    >
      <div
        ref={dialogRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        data-lenis-prevent
      >
        <button
          type="button"
          className="contact-modal__close"
          aria-label="Close contact dialog"
          onClick={handleClose}
        >
          <X size={20} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <aside className="contact-modal__aside">
          <div className="contact-modal__copy">
            <p className="contact-modal__eyebrow">Get in touch</p>
            <h2 id="contact-modal-title" className="contact-modal__title">
              Contact <Mark>EdAura</Mark>
            </h2>
            <p className="contact-modal__desc">
              Have a question or need assistance? Get in touch with our team.
            </p>
          </div>

          <div className="contact-modal__visual">
            <img
              src={dreamingSkylineImg}
              alt="Smiling student holding passport and looking toward a city skyline and aeroplane illustration"
              className="contact-modal__portrait"
              width={1281}
              height={1228}
              loading="eager"
            />
          </div>

          <svg
            className="contact-modal__wave"
            viewBox="0 0 360 18"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 14C78 4 154 2 232 9C284 13.5 326 11 360 5"
              fill="none"
              stroke="#C69A45"
              strokeWidth="2.2"
            />
          </svg>
        </aside>

        <div className="contact-modal__main" data-lenis-prevent>
          <form className="contact-modal__form" noValidate onSubmit={handleSubmit}>
            <div className={`field${errors.name ? ' has-error' : ''}`}>
              <label htmlFor="modal-contact-name">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="modal-contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={updateField('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'modal-contact-name-error' : undefined}
                placeholder="Enter your name"
              />
              {errors.name ? (
                <p className="field__error" id="modal-contact-name-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.email ? ' has-error' : ''}`}>
              <label htmlFor="modal-contact-email">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="modal-contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={updateField('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'modal-contact-email-error' : undefined}
                placeholder="Enter your email"
              />
              {errors.email ? (
                <p className="field__error" id="modal-contact-email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.phone ? ' has-error' : ''}`}>
              <label htmlFor="modal-contact-phone">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <input
                id="modal-contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={updateField('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'modal-contact-phone-error' : undefined}
                placeholder="Enter your phone number"
              />
              {errors.phone ? (
                <p className="field__error" id="modal-contact-phone-error">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div className={`field${errors.interest ? ' has-error' : ''}`}>
              <label htmlFor="modal-contact-interest">
                Subject <span aria-hidden="true">*</span>
              </label>
              <select
                id="modal-contact-interest"
                name="interest"
                value={selectedInterest}
                onChange={updateField('interest')}
                aria-invalid={Boolean(errors.interest)}
                aria-describedby={errors.interest ? 'modal-contact-interest-error' : undefined}
              >
                <option value="">Select a subject</option>
                {interestOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.interest ? (
                <p className="field__error" id="modal-contact-interest-error">
                  {errors.interest}
                </p>
              ) : null}
            </div>

            <div className={`field field--full${errors.message ? ' has-error' : ''}`}>
              <label htmlFor="modal-contact-message">
                Your Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="modal-contact-message"
                name="message"
                value={values.message}
                onChange={updateField('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'modal-contact-message-error' : undefined}
                placeholder="Type your message here..."
              />
              {errors.message ? (
                <p className="field__error" id="modal-contact-message-error">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="contact-modal__submit-row">
              <Button type="submit">Send Message</Button>
              <p className="contact-modal__preview-note">
                Opens WhatsApp ({contactChannels.whatsappDisplay}) with your details filled in.
                Review the message, then press Send in WhatsApp.
              </p>
            </div>

            {whatsappLink ? (
              <div
                ref={statusRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="contact-modal__status-wrap"
              >
                <div className="form-status form-status--success">
                  <CheckCircle2 size={18} strokeWidth={1.6} aria-hidden="true" />
                  <p>
                    <strong>WhatsApp has opened with your enquiry.</strong> Your message is not
                    sent until you press Send in WhatsApp.{' '}
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      WhatsApp didn’t open? Open it here
                    </a>
                  </p>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  )
}
