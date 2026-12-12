import { useRouter } from 'next/router'
import { createContext, useContext, useEffect, useState } from 'react'

type Stage = 'intro' | 'entering' | 'settling' | 'ready'
const IntroContext = createContext<{
  stage: Stage
  setStage: (stage: Stage) => void
  reduced: boolean
} | null>(null)

export default function IntroContextProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { pathname } = useRouter()
  const [stage, setStage] = useState<Stage>('intro')
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function update() {
      setReduced(preference.matches)
      if (preference.matches || pathname !== '/') setStage('ready')
    }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [pathname])

  // Keep the heavy grid mount out of the portrait and button choreography.
  useEffect(() => {
    if (stage !== 'settling') return
    const timer = window.setTimeout(() => setStage('ready'), 900)
    return () => window.clearTimeout(timer)
  }, [stage])

  return (
    <IntroContext.Provider value={{ stage, setStage, reduced }}>
      {children}
    </IntroContext.Provider>
  )
}

export function useIntroContext() {
  const context = useContext(IntroContext)
  if (!context) throw new Error('Missing IntroContextProvider')
  return context
}
