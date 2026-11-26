import AnimatedHeading from './AnimatedHeading'
import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  aside,
  light = false,
  level = 'h2',
  className = '',
  id,
}) {
  return (
    <div className={`section-head${className ? ` ${className}` : ''}`}>
      <div className="section-head__copy">
        <Reveal as="p" className={`eyebrow${light ? ' eyebrow--light' : ''}`}>
          {eyebrow}
        </Reveal>
        <AnimatedHeading as={level} lines={title} className="h-lg" id={id} />
      </div>
      {aside ? (
        <Reveal as="div" className="section-head__aside" delay={0.08}>
          {aside}
        </Reveal>
      ) : null}
    </div>
  )
}
