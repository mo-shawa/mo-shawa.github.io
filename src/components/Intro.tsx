import { motion } from 'framer-motion'

import { useIntroContext } from '@/contexts/introContext'
import { ease } from '@/utils/framer'

import HeroCard from './HeroCard'

export default function Intro() {
  const { setStage } = useIntroContext()

  return (
    <motion.div
      animate={{ opacity: 1 }}
      onAnimationComplete={() => setStage('entering')}
      transition={{ duration: 2, ease }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-4"
    >
      <HeroCard />
    </motion.div>
  )
}
