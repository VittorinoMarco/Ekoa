import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getServiceBySlug } from '../data/content'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import { ArrowButton } from '../components/ui/ArrowButton'
import { Button } from '../components/ui/Button'

export function ServicePage() {
  const { slug } = useParams()
  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service) {
    return <Navigate to="/" replace />
  }

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="mb-8">
            <Link
              to="/#servizi"
              className="text-sm text-ekoa-text-muted transition hover:text-ekoa-accent"
            >
              ← Torna ai servizi
            </Link>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <motion.div variants={fadeUp}>
              <p className="mb-4 text-xs font-medium tracking-[0.2em] text-ekoa-text-muted uppercase">
                Servizio
              </p>
              <h1 className="mb-6 text-4xl font-bold uppercase leading-tight sm:text-5xl">
                {service.title}
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-ekoa-text-muted">
                {service.shortDescription}
              </p>
              <div className="mb-8 flex flex-wrap gap-2">
                {(service.tags ?? []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ekoa-accent/20 px-4 py-1.5 text-xs font-medium text-ekoa-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mb-10 text-base leading-relaxed text-ekoa-text-muted">
                {service.description}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button to="/contatti">Prenota una consulenza</Button>
                <ArrowButton to="/contatti" ariaLabel="Vai ai contatti" />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="overflow-hidden rounded-[var(--radius-card-lg)] shadow-xl"
            >
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[4/5] w-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
