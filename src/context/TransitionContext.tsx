import { createContext, useContext, useState, type ReactNode } from 'react'

interface TransitionOrigin {
  x: number
  y: number
}

interface TransitionContextValue {
  origin: TransitionOrigin
  setOrigin: (origin: TransitionOrigin) => void
}

const defaultOrigin: TransitionOrigin = {
  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
  y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
}

const TransitionContext = createContext<TransitionContextValue>({
  origin: defaultOrigin,
  setOrigin: () => {},
})

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [origin, setOrigin] = useState<TransitionOrigin>(defaultOrigin)

  return (
    <TransitionContext.Provider value={{ origin, setOrigin }}>
      {children}
    </TransitionContext.Provider>
  )
}

export function useTransitionOrigin() {
  return useContext(TransitionContext)
}

export function captureClickOrigin(
  event: React.MouseEvent,
  setOrigin: (origin: TransitionOrigin) => void,
) {
  setOrigin({ x: event.clientX, y: event.clientY })
}
