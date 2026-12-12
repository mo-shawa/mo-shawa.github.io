import { motion, useAnimate } from 'framer-motion'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { useEffect, useState } from 'react'

import { useIntroContext } from '@/contexts/introContext'
import { genGradient } from '@/utils/culler'
import { ease } from '@/utils/framer'
import { useTheme } from '@/contexts/themeContext'

import TextMask from './TextMask'
import ThemeToggle from './ThemeToggle'

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'] })

export default function Navbar() {
  const [scope, animate] = useAnimate()
  const { stage, reduced } = useIntroContext()
  const shouldShowIntro = stage === 'intro'
  const { theme } = useTheme()
  function orbGradientOptions(theme: string) {
    if (theme === 'dark') {
      return {
        direction: 'to bottom right' as const,
        type: 'rgb' as const,
        minB: 40,
        minG: 40,
        minR: 40,
        maxB: 120,
        maxG: 120,
        maxR: 120,
      }
    }
    return {
      direction: 'to bottom right' as const,
      type: 'rgb' as const,
      minB: 212,
      minG: 212,
      minR: 212,
    }
  }

  const [gradient, setGradient] = useState<string>()

  // Regenerate orb gradient on theme change
  useEffect(() => {
    setGradient(genGradient(orbGradientOptions(theme)))
  }, [theme])

  const orbAnimation = async () => {
    if (reduced) {
      setGradient(genGradient(orbGradientOptions(theme)))
      return
    }
    await animate(scope.current, {
      opacity: 0,
      transition: {
        duration: 2,
        ease: ease,
        delay: shouldShowIntro ? 4 : 0,
      },
    })

    setGradient(genGradient(orbGradientOptions(theme)))

    await animate(scope.current, {
      opacity: 1,
      transition: {
        ease,
      },
    })
  }

  return (
    <motion.nav
      key={reduced ? 'static' : 'animated'}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ease, delay: shouldShowIntro ? 2 : 0, duration: 1 }}
      className={`fixed inset-0 z-50 h-16 w-full  ${plusJakartaSans.className} flex items-center`}
    >
      <motion.div className="relative mx-auto flex max-w-7xl items-center justify-center">
        <div className="flex items-center gap-2 rounded-3xl bg-white/70 p-4  filter backdrop-blur-xl dark:bg-zinc-900/70 dark:text-zinc-100">
          <motion.button
            aria-label="Change accent color"
            drag={!reduced}
            onClick={orbAnimation}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            whileDrag={{ scale: 2.1 }}
            dragElastic={0.1}
            ref={scope}
            layoutId="orb"
            className="orb inset-0 aspect-square h-5 w-5 cursor-pointer rounded-full active:cursor-grabbing"
            style={{
              background: gradient,
            }}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
          />
          <motion.div className="relative flex items-start">
            <div onClick={orbAnimation}>
              <TextMask
                type="letter"
                className="whitespace-nowrap text-sm font-semibold tracking-widest"
              >
                SHAWA.DEV
              </TextMask>
            </div>
          </motion.div>
          <ThemeToggle />
        </div>
      </motion.div>
    </motion.nav>
  )
}
