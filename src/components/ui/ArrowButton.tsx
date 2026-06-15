import { Link } from 'react-router-dom'

interface ArrowButtonProps {
  to?: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  className?: string
  ariaLabel?: string
}

export function ArrowButton({
  to,
  href,
  onClick,
  className = '',
  ariaLabel = 'Apri',
}: ArrowButtonProps) {
  const classes = `inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ekoa-accent shadow-md backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white ${className}`

  const icon = (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M4 9H14M14 9L10 5M14 9L10 13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {icon}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target="_blank"
        rel="noreferrer"
      >
        {icon}
      </a>
    )
  }

  return (
    <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel}>
      {icon}
    </button>
  )
}
