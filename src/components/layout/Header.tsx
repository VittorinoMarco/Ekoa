import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { navLinks, siteInfo } from '../../data/content'
import { Button } from '../ui/Button'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const handleNavClick = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={handleNavClick}>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ekoa-accent text-sm font-semibold text-white">
            EK
          </div>
          <span className="hidden text-sm font-medium tracking-[0.2em] text-ekoa-text sm:block">
            EKOA
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-xs font-medium tracking-[0.18em] text-ekoa-text/80 transition-colors hover:text-ekoa-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(siteInfo.address)}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ekoa-text/70 transition hover:border-ekoa-accent hover:text-ekoa-accent"
            aria-label="Indirizzo"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 14s5-3.5 5-7a5 5 0 1 0-10 0c0 3.5 5 7 5 7Z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle cx="8" cy="7" r="1.5" fill="currentColor" />
            </svg>
          </a>
          <Button to="/contatti" variant="primary" className="px-5 py-2.5 text-xs uppercase">
            Prenota
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5 bg-ekoa-text" />
            <span className="block h-0.5 w-5 bg-ekoa-text" />
          </div>
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-black/5 bg-white px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={handleNavClick}
                className="text-sm font-medium tracking-[0.15em]"
              >
                {link.label}
              </Link>
            ))}
            <Button to="/contatti" className="w-full justify-center text-xs uppercase">
              Prenota
            </Button>
          </div>
        </motion.nav>
      )}

      {location.pathname !== '/' && (
        <div className="sr-only" aria-live="polite">
          Pagina: {location.pathname}
        </div>
      )}
    </header>
  )
}
