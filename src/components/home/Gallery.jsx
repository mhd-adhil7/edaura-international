import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import AnimatedHeading from '../AnimatedHeading'
import Img from '../Img'
import Reveal from '../Reveal'
import { galleryItems } from '../../data/site'
import { useLenis } from '../../hooks/useSmoothScroll'
import { gsap, prefersReducedMotion } from '../../utils/motion'

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const sectionRef = useRef(null)
  const lightboxRef = useRef(null)
  const closeRef = useRef(null)
  const previousFocus = useRef(null)
  const lenisRef = useLenis()
  const total = galleryItems.length
  const isOpen = activeIndex !== null
  const activeItem = isOpen ? galleryItems[activeIndex] : null

  const openLightbox = (index) => {
    previousFocus.current = document.activeElement
    setActiveIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    window.requestAnimationFrame(() => previousFocus.current?.focus?.())
  }, [])

  const step = useCallback(
    (direction) => {
      setActiveIndex((current) => {
        if (current === null) return current
        return (current + direction + total) % total
      })
    },
    [total],
  )

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root || prefersReducedMotion()) return undefined

    const grid = root.querySelector('.gallery-grid')
    const items = root.querySelectorAll('.gallery-item')
    if (!grid || !items.length) return undefined

    let revealed = false
    let observer
    let tween

    const reveal = () => {
      if (revealed) return
      revealed = true
      observer?.disconnect()
      tween = gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' },
      )
    }

    if (grid.getBoundingClientRect().top <= window.innerHeight * 0.94) {
      reveal()
      return () => tween?.kill()
    }

    gsap.set(items, { opacity: 0, y: 18 })
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top <= window.innerHeight * 0.94)) {
          reveal()
        }
      },
      { threshold: 0.02 },
    )
    observer.observe(grid)

    return () => {
      observer?.disconnect()
      tween?.kill()
      gsap.set(items, { clearProps: 'transform,opacity' })
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const lenis = lenisRef?.current
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        step(-1)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        step(1)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = lightboxRef.current?.querySelectorAll(
        'button:not([disabled])',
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

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [isOpen, lenisRef, closeLightbox, step])

  return (
    <section className="section gallery-section" aria-labelledby="gallery-title" ref={sectionRef}>
      <div className="container">
        <div className="gallery-section__head">
          <div>
            <Reveal as="p" className="eyebrow">Student life</Reveal>
            <AnimatedHeading
              as="h2"
              id="gallery-title"
              className="h-lg"
              lines={[
                <>Moments between</>,
                <>
                  <span className="serif gold">milestones.</span>
                </>,
              ]}
            />
          </div>
          <Reveal as="p" className="body-copy gallery-section__intro" delay={0.08}>
            A glimpse of the places, people and possibilities that shape the student journey. All
            imagery is representative.
          </Reveal>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <figure className="gallery-item" key={item.image}>
              <div className="gallery-item__frame">
                <Img
                  name={item.image}
                  alt={item.alt}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 38vw"
                />
                <button
                  type="button"
                  className="gallery-item__trigger"
                  onClick={() => openLightbox(index)}
                  aria-label={`View “${item.title}” larger`}
                >
                  <span className="gallery-item__open" aria-hidden="true">
                    <Maximize2 size={15} strokeWidth={1.5} />
                  </span>
                </button>
              </div>
              <figcaption className="gallery-item__caption">
                <span className="gallery-item__title">{item.title}</span>
                <span className="gallery-item__meta">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {isOpen ? (
        <div
          className="gallery-lightbox"
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label="Student life image gallery"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox()
          }}
        >
          <div className="gallery-lightbox__panel">
            <button
              type="button"
              className="gallery-lightbox__close"
              onClick={closeLightbox}
              ref={closeRef}
              aria-label="Close image viewer"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--prev"
              onClick={() => step(-1)}
              aria-label="Previous image"
            >
              <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <figure className="gallery-lightbox__figure" key={activeItem.image}>
              <div className="gallery-lightbox__image">
                <Img
                  name={activeItem.image}
                  alt={activeItem.alt}
                  priority
                  sizes="90vw"
                />
              </div>
              <figcaption className="gallery-lightbox__caption">
                <span className="gallery-lightbox__title">{activeItem.title}</span>
                <span className="gallery-lightbox__meta">{activeItem.caption}</span>
                <span className="gallery-lightbox__count" aria-live="polite">
                  {activeIndex + 1} of {total}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="gallery-lightbox__nav gallery-lightbox__nav--next"
              onClick={() => step(1)}
              aria-label="Next image"
            >
              <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
