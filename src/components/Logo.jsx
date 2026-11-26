import { Link } from 'react-router-dom'
import logoTransparent from '../assets/edaura-logo-transparent.png'

export default function Logo({ light = false, asLink = true, className = '' }) {
  const image = (
    <img
      src={logoTransparent}
      alt="EdAura International"
      className="logo__img"
      width={1447}
      height={740}
      decoding="async"
    />
  )

  const content = light ? <span className="logo__surface">{image}</span> : image
  const classes = `logo${light ? ' logo--light' : ''}${className ? ` ${className}` : ''}`

  if (!asLink) {
    return <span className={classes}>{content}</span>
  }

  return (
    <Link to="/" className={classes} aria-label="EdAura International — home">
      {content}
    </Link>
  )
}
