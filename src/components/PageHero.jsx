import { Link } from 'react-router-dom'
import AnimatedHeading from './AnimatedHeading'
import Img from './Img'
import Reveal from './Reveal'

/**
 * Inner-page masthead. One content model, several art-directed layouts:
 * split · panorama · band · ledger · minimal (with an optional reverse).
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
  variant = 'split',
  reverse = false,
}) {
  const dark = variant === 'band'
  const classes = [
    'page-hero',
    `page-hero--${variant}`,
    reverse ? 'page-hero--reverse' : '',
    dark ? 'on-dark' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      <div className="page-hero__frame">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <Reveal as="div" className="page-hero__masthead">
              {breadcrumb ? (
                <nav className="breadcrumb" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{breadcrumb}</span>
                </nav>
              ) : null}
              <p className={`eyebrow${dark ? ' eyebrow--light' : ''}`}>{eyebrow}</p>
            </Reveal>
            <AnimatedHeading
              as="h1"
              className="page-hero__title"
              lines={title}
              trigger="load"
              delay={0.05}
            />
            {lead ? (
              <Reveal as="p" className="lead page-hero__lead" delay={0.14}>
                {lead}
              </Reveal>
            ) : null}
          </div>

          {aside || meta.length ? (
            <Reveal as="div" className="page-hero__aside" delay={0.2}>
              {aside ? (
                <p className="page-hero__aside-copy">
                  <span className="dot" aria-hidden="true" />
                  {aside}
                </p>
              ) : null}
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
            <Reveal className="page-hero__media" delay={0.1} data-hero-media>
              <Img name={image} alt={imageAlt} priority sizes="(max-width: 1024px) 100vw, 56vw" />
              {imageTag ? (
                <span className="page-hero__media-tag tag tag--glass">
                  <span className="dot" aria-hidden="true" />
                  {imageTag}
                </span>
              ) : null}
            </Reveal>
          ) : null}
        </div>
      </div>
    </header>
  )
}
