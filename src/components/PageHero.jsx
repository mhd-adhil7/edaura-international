import { Link } from 'react-router-dom'
import AnimatedHeading from './AnimatedHeading'
import Img from './Img'
import Reveal from './Reveal'

/**
 * Editorial page masthead. Variants art-direct the same content so each
 * section of the site can feel distinct without duplicating markup.
 */
export default function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  meta = [],
  image,
  imageAlt,
  imageTag,
  breadcrumb,
  variant = 'portrait',
  children,
}) {
  return (
    <header className={`page-hero page-hero--${variant}`}>
      <div className="container">
        <Reveal as="div" className="page-hero__masthead">
          {breadcrumb ? (
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{breadcrumb}</span>
            </nav>
          ) : (
            <span className="page-hero__masthead-mark" aria-hidden="true" />
          )}
          <p className="eyebrow eyebrow--plain">{eyebrow}</p>
        </Reveal>

        <div className="page-hero__layout">
          <div className="page-hero__copy">
            <AnimatedHeading as="h1" lines={title} trigger="load" delay={0.05} />
            {lead ? (
              <Reveal as="p" className="lead page-hero__lead" delay={0.12}>
                {lead}
              </Reveal>
            ) : null}
          </div>

          {aside || meta.length ? (
            <Reveal as="div" className="page-hero__aside" delay={0.16}>
              {aside ? <p className="page-hero__aside-copy">{aside}</p> : null}
              {meta.length ? (
                <dl className="page-hero__meta">
                  {meta.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </Reveal>
          ) : null}

          {image ? (
            <Reveal className="page-hero__media" delay={0.08} data-parallax>
              <Img name={image} alt={imageAlt} priority sizes="(max-width: 1024px) 100vw, 58vw" />
              {imageTag ? (
                <span className="page-hero__media-tag">
                  <span className="page-hero__media-dot" aria-hidden="true" />
                  {imageTag}
                </span>
              ) : null}
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <Reveal className="page-hero__extra" delay={0.2}>
            {children}
          </Reveal>
        ) : null}
      </div>
    </header>
  )
}
