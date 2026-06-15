import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { heroImage, quickServices, siteInfo } from '../../data/content'
import { captureClickOrigin, useTransitionOrigin } from '../../context/TransitionContext'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import { ArrowButton } from '../ui/ArrowButton'
import { Button } from '../ui/Button'

export function Hero() {
  const { setOrigin } = useTransitionOrigin()

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 pt-10 lg:px-8 lg:pb-28 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 text-xs font-medium tracking-[0.25em] text-ekoa-text-muted uppercase"
          >
            Medical & Beauty Clinic
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mb-8 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-ekoa-text sm:text-5xl lg:text-6xl"
          >
            {siteInfo.tagline}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mb-10 max-w-md text-base leading-relaxed text-ekoa-text-muted"
          >
            {siteInfo.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-ekoa-text">I nostri servizi</span>
              <Link
                to="/#servizi"
                className="text-sm text-ekoa-accent transition hover:underline"
              >
                Vedi tutti
              </Link>
            </div>
            <div className="space-y-3">
              {quickServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/servizi/${service.slug}`}
                  onClick={(e) => captureClickOrigin(e, setOrigin)}
                  className="group flex items-center gap-4 rounded-[20px] bg-ekoa-muted p-3 transition hover:bg-white hover:shadow-sm"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />
                  <span className="flex-1 text-sm font-medium">{service.title}</span>
                  <ArrowButton
                    to={`/servizi/${service.slug}`}
                    onClick={(e) => captureClickOrigin(e, setOrigin)}
                    ariaLabel={`Apri ${service.title}`}
                  />
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Button to="/contatti" className="uppercase">
              Prenota una consulenza
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[var(--radius-card-lg)] shadow-xl">
            <img
              src={heroImage}
              alt="Clinica EKOA Medical and Beauty"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent p-6">
              <div className="flex items-center gap-3 rounded-full bg-white/90 px-4 py-3 backdrop-blur">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5" stroke="#666" strokeWidth="1.2" />
                  <path d="M11 11L14 14" stroke="#666" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <span className="text-sm text-ekoa-text-muted">Cerca un trattamento...</span>
              </div>
            </div>
            <div className="absolute right-4 top-4">
              <Button to="/contatti" className="px-4 py-2 text-xs uppercase shadow-lg">
                Prenota
              </Button>
            </div>
            <div className="absolute bottom-24 right-4 flex flex-col gap-2">
              <a
                href={siteInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ekoa-accent shadow backdrop-blur transition hover:scale-105"
                aria-label="Instagram"
              >
                IG
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function ReviewsSection() {
  return (
    <section id="recensioni" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeUp}
            className="mb-12 text-center text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Recensioni
          </motion.h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Giulia M.',
                text: 'Professionalità e attenzione uniche. Il percorso tricologico ha fatto una differenza enorme.',
              },
              {
                name: 'Laura B.',
                text: 'Ambiente elegante e accogliente. Mi sono sentita seguita in ogni fase del trattamento.',
              },
              {
                name: 'Elena R.',
                text: 'Consulenza chiara e risultati naturali. Consigliatissima per medicina estetica.',
              },
            ].map((review) => (
              <motion.blockquote
                key={review.name}
                variants={fadeUp}
                className="rounded-[var(--radius-card)] bg-ekoa-muted p-8"
              >
                <p className="mb-6 text-sm leading-relaxed text-ekoa-text-muted">{review.text}</p>
                <footer className="text-sm font-semibold">{review.name}</footer>
              </motion.blockquote>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
