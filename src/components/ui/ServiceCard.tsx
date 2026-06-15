import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowButton } from './ArrowButton'
import {
  captureClickOrigin,
  useTransitionOrigin,
} from '../../context/TransitionContext'

interface ServiceCardProps {
  title: string
  image: string
  slug?: string
  href?: string
  gridClass?: string
  variant?: 'image' | 'instagram'
}

export function ServiceCard({
  title,
  image,
  slug,
  href,
  gridClass = '',
  variant = 'image',
}: ServiceCardProps) {
  const { setOrigin } = useTransitionOrigin()

  const handleClick = (e: React.MouseEvent) => {
    captureClickOrigin(e, setOrigin)
  }

  if (variant === 'instagram') {
    return (
      <motion.div
        className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-white p-8 shadow-sm ${gridClass}`}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <p className="max-w-[180px] text-lg font-medium leading-snug text-ekoa-text">
          Altre direzioni su Instagram
        </p>
        <div className="flex justify-end">
          <ArrowButton href={href} onClick={handleClick} ariaLabel="Visita Instagram" />
        </div>
      </motion.div>
    )
  }

  const content = (
    <>
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      <div className="relative flex h-full min-h-[220px] flex-col justify-between p-6">
        <h3 className="max-w-[70%] text-lg font-semibold uppercase tracking-wide text-white">
          {title}
        </h3>
        <div className="flex justify-end">
          <ArrowButton
            to={slug ? `/servizi/${slug}` : undefined}
            href={href}
            onClick={handleClick}
            ariaLabel={`Scopri ${title}`}
          />
        </div>
      </div>
    </>
  )

  const cardClass = `group relative overflow-hidden rounded-[var(--radius-card)] shadow-sm ${gridClass}`

  if (slug) {
    return (
      <motion.div
        className={cardClass}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        <Link to={`/servizi/${slug}`} className="block h-full" onClick={handleClick}>
          {content}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cardClass}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {content}
    </motion.div>
  )
}
