import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  aside,
  light = false,
  align = 'split',
  level = 'h2',
  size = 'h-lg',
  className = '',
  id,
}) {
  const classes = ['section-head', align === 'center' ? 'section-head--center' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      <div className="section-head__copy">
        {eyebrow ? (
          <Reveal as="p" className={`eyebrow${light ? ' eyebrow--light' : ''}`}>
            {eyebrow}
          </Reveal>
        ) : null}
        <AnimatedHeading as={level} lines={title} className={size} id={id} />
      </div>
      {aside ? (
        <Reveal as="div" className="section-head__aside" delay={0.08}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  )
}
