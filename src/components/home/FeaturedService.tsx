import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { featuredService } from '../../data/content'
import { captureClickOrigin, useTransitionOrigin } from '../../context/TransitionContext'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import { ArrowButton } from '../ui/ArrowButton'

export function FeaturedService() {
  const { setOrigin } = useTransitionOrigin()

  return (
    <section className="bg-ekoa-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-12"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-ekoa-text-muted uppercase">
              In evidenza
            </p>
            <h2 className="mb-6 text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
              {featuredService.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {(featuredService.tags ?? []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ekoa-accent/20 px-4 py-1.5 text-xs font-medium text-ekoa-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mx-auto overflow-hidden rounded-full shadow-lg"
          >
            <img
              src={featuredService.image}
              alt={featuredService.title}
              className="h-56 w-56 object-cover lg:h-72 lg:w-72"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col justify-between gap-8">
            <p className="text-sm leading-relaxed text-ekoa-text-muted lg:text-base">
              {featuredService.description}
            </p>
            <div className="flex items-center justify-between gap-4">
              <Link
                to={`/servizi/${featuredService.slug}`}
                onClick={(e) => captureClickOrigin(e, setOrigin)}
                className="text-sm font-medium text-ekoa-text transition hover:text-ekoa-accent"
              >
                Scopri di più sul trattamento
              </Link>
              <ArrowButton
                to={`/servizi/${featuredService.slug}`}
                onClick={(e) => captureClickOrigin(e, setOrigin)}
                ariaLabel="Scopri di più"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
