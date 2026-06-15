import { Link } from 'react-router-dom'
import { navLinks, siteInfo } from '../../data/content'

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-ekoa-muted">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ekoa-accent text-sm font-semibold text-white">
            EK
          </div>
          <h3 className="mb-3 text-lg font-semibold">{siteInfo.name}</h3>
          <p className="max-w-sm text-sm leading-relaxed text-ekoa-text-muted">
            {siteInfo.description}
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold tracking-[0.18em]">NAVIGAZIONE</h4>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-ekoa-text-muted transition hover:text-ekoa-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold tracking-[0.18em]">CONTATTI</h4>
          <ul className="space-y-3 text-sm text-ekoa-text-muted">
            <li>{siteInfo.address}</li>
            <li>
              <a href={`mailto:${siteInfo.email}`} className="hover:text-ekoa-accent">
                {siteInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${siteInfo.phone.replace(/\s/g, '')}`} className="hover:text-ekoa-accent">
                {siteInfo.phone}
              </a>
            </li>
            <li>{siteInfo.hours}</li>
            <li>
              <a
                href={siteInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-ekoa-accent hover:underline"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/5 px-6 py-6 text-center text-xs text-ekoa-text-muted">
        © {new Date().getFullYear()} {siteInfo.name}. Tutti i diritti riservati.
      </div>
    </footer>
  )
}
