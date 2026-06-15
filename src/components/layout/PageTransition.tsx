import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { useTransitionOrigin } from '../../context/TransitionContext'

export function PageTransition() {
  const location = useLocation()
  const outlet = useOutlet()
  const { origin } = useTransitionOrigin()
  const [showOverlay, setShowOverlay] = useState(false)

  useEffect(() => {
    setShowOverlay(true)
    const timer = window.setTimeout(() => setShowOverlay(false), 650)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, scale: 1.05, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {outlet}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showOverlay && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[100] bg-ekoa-accent"
            initial={{
              clipPath: `circle(0% at ${origin.x}px ${origin.y}px)`,
              opacity: 1,
            }}
            animate={{
              clipPath: `circle(150% at ${origin.x}px ${origin.y}px)`,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </>
  )
}
