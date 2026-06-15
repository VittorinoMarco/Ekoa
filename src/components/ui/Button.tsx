import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  onClick?: (e: React.MouseEvent) => void
  variant?: ButtonVariant
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-ekoa-accent text-white hover:bg-ekoa-accent-light shadow-sm',
  outline:
    'border border-ekoa-text/15 text-ekoa-text hover:border-ekoa-accent hover:text-ekoa-accent',
  ghost: 'text-ekoa-text hover:text-ekoa-accent',
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
