import { motion } from 'framer-motion'
import { services, siteInfo } from '../../data/content'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'
import { ServiceCard } from '../ui/ServiceCard'

export function ServicesGrid() {
  return (
    <section id="servizi" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            id="cosmetica"
            className="mb-3 text-sm font-medium tracking-[0.2em] text-ekoa-text-muted uppercase"
          >
            Cosmetologia / Medicina estetica
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mb-12 max-w-2xl text-3xl font-light leading-tight sm:text-4xl lg:text-5xl"
          >
            Trattamenti pensati per il tuo benessere
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            className="grid auto-rows-[220px] gap-4 md:grid-cols-4"
          >
            {services.map((service) => (
              <motion.div key={service.slug} variants={fadeUp} className={service.gridClass}>
                <ServiceCard
                  title={service.title}
                  image={service.image}
                  slug={service.slug}
                  gridClass="h-full"
                />
              </motion.div>
            ))}
            <motion.div variants={fadeUp}>
              <ServiceCard
                title="Instagram"
                image=""
                href={siteInfo.instagram}
                variant="instagram"
                gridClass="h-full"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
