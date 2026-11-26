import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

const SESSION_KEY = 'edaura_contact_modal_session'

function readSessionHandled() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function writeSessionHandled() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

const ContactModalContext = createContext(null)

export function ContactModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialSubject, setInitialSubject] = useState('')
  const sessionHandledRef = useRef(readSessionHandled())
  const triggerElRef = useRef(null)

  const markSessionHandled = useCallback(() => {
    sessionHandledRef.current = true
    writeSessionHandled()
  }, [])

  const openContactModal = useCallback(
    (options = {}) => {
      const { subject = '', triggerEl = null } = options
      markSessionHandled()
      triggerElRef.current =
        triggerEl ||
        (document.activeElement instanceof HTMLElement ? document.activeElement : null)
      if (subject) {
        setInitialSubject(subject)
      }
      setIsOpen(true)
    },
    [markSessionHandled],
  )

  const tryAutoOpenFromAcademy = useCallback(() => {
    if (isOpen || sessionHandledRef.current || readSessionHandled()) {
      return false
    }
    markSessionHandled()
    triggerElRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setIsOpen(true)
    return true
  }, [isOpen, markSessionHandled])

  const closeContactModal = useCallback(() => {
    markSessionHandled()
    setIsOpen(false)
    setInitialSubject('')
  }, [markSessionHandled])

  const value = useMemo(
    () => ({
      isOpen,
      initialSubject,
      triggerElRef,
      openContactModal,
      tryAutoOpenFromAcademy,
      closeContactModal,
    }),
    [isOpen, initialSubject, openContactModal, tryAutoOpenFromAcademy, closeContactModal],
  )

  return <ContactModalContext.Provider value={value}>{children}</ContactModalContext.Provider>
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext)
  if (!ctx) {
    throw new Error('useContactModal must be used inside ContactModalProvider')
  }
  return ctx
}
