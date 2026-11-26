import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function Button({
  children,
  to,
  href,
  variant = 'solid',
  size,
  icon = true,
  className = '',
  ...rest
}) {
  const classes = [
    'btn',
    variant !== 'solid' ? `btn--${variant}` : '',
    size === 'sm' ? 'btn--sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span>{children}</span>
      {icon ? <ArrowUpRight className="btn__icon" strokeWidth={1.6} aria-hidden="true" /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}

export function LinkArrow({ children, to, light = false, className = '', ...rest }) {
  const classes = `link-arrow${light ? ' link-arrow--light' : ''}${className ? ` ${className}` : ''}`
  const icon = <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        <span>{children}</span>
        {icon}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  )
}
