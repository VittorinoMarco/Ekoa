import { motion } from 'framer-motion'
import { features } from '../../data/content'
import { fadeScale, fadeUp, staggerContainer, viewportOnce } from '../../lib/motion'

const positions = [
  'lg:col-start-1 lg:row-start-1 lg:justify-self-end',
  'lg:col-start-3 lg:row-start-1 lg:justify-self-start',
  'lg:col-start-1 lg:row-start-3 lg:justify-self-end',
  'lg:col-start-3 lg:row-start-3 lg:justify-self-start',
]

export function WhyUs() {
  return (
    <section className="bg-ekoa-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="relative grid gap-6 lg:grid-cols-3 lg:grid-rows-3 lg:items-center lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.article
              key={feature.number}
              variants={fadeScale}
              className={`rounded-[var(--radius-card)] bg-white p-6 shadow-sm lg:max-w-sm ${positions[index]}`}
              whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-ekoa-muted text-xs font-semibold text-ekoa-accent">
                {feature.number}
              </div>
              <h3 className="mb-3 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-ekoa-text-muted">{feature.description}</p>
            </motion.article>
          ))}

          <motion.div
            variants={fadeUp}
            className="relative mx-auto flex h-48 w-48 items-center justify-center lg:col-start-2 lg:row-start-2"
          >
            <div className="absolute inset-0 rounded-full border border-ekoa-accent/10" />
            <div className="absolute inset-4 rounded-full border border-ekoa-accent/15" />
            <div className="absolute inset-8 rounded-full border border-ekoa-accent/20" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white text-center shadow-sm">
              <span className="text-xs font-semibold tracking-[0.2em] text-ekoa-accent">
                PERCHÉ
                <br />
                NOI?
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
