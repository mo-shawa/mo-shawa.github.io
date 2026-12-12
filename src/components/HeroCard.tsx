import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import { useIntroContext } from '@/contexts/introContext'
import {
  contactModalButtonVariants,
  ease,
  heroCardVariants,
  socialsContainerVariants,
} from '@/utils/framer'

import Poppers from './Poppers'
import { ProfileLinks } from './SocialButton'
import TextMask from './TextMask'

const titleClasses =
  'pointer-events-none w-full text-2xl sm:text-3xl font-semibold leading-snug tracking-tight md:text-4xl lg:whitespace-nowrap'

export default function HeroCard({ onContact }: { onContact?: () => void }) {
  const { stage, reduced } = useIntroContext()
  const shouldShowIntro = stage === 'intro'
  const cardRef = useRef<HTMLDivElement>(null)

  // The 400 hover cells are only an idle hover effect. Mounting them during
  // the intro morph adds ~800 DOM operations to the swap commit and puts them
  // inside the layer that is being rescaled every frame, so mount them once
  // the intro choreography has settled.
  const [showPoppers, setShowPoppers] = useState(stage === 'ready')
  useEffect(() => {
    if (shouldShowIntro || showPoppers) return
    // After the projects grid has mounted and finished its entrance.
    const id = window.setTimeout(() => setShowPoppers(true), 4000)
    return () => window.clearTimeout(id)
  }, [shouldShowIntro, showPoppers])

  // While the layout morph runs, Framer rescales this card every frame.
  // will-change makes Chrome rasterize it once and scale the texture on the
  // compositor instead of re-rasterizing the whole card each frame. Removed
  // afterwards so the card is re-rasterized crisply at its final size.
  const setWillChange = (value: 'transform' | 'auto') => {
    if (cardRef.current) cardRef.current.style.willChange = value
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      layoutId="hero-card"
      onLayoutAnimationStart={() => setWillChange('transform')}
      onLayoutAnimationComplete={() => setWillChange('auto')}
      // Radius in style (not a class) so Framer can scale-correct it.
      style={{ borderRadius: 24 }}
      className={`relative flex max-w-5xl flex-col gap-8 bg-gradient-to-br from-zinc-50 via-orange-50 to-blue-50 p-6 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-indigo-950/60 sm:gap-12 sm:p-10 ${
        shouldShowIntro ? 'items-center' : 'min-h-[33vh] items-start'
      }`}
      transition={{
        duration: 1,
        ease,
      }}
    >
      {!reduced && !shouldShowIntro && showPoppers && <Poppers />}
      {shouldShowIntro ? (
        <motion.div className={titleClasses}>
          <TextMask layoutId="hero-card-title-1">
            Hello, I&apos;m Mahmoud.
          </TextMask>
          <TextMask layoutId="hero-card-title-2">
            I&apos;m a Fullstack Engineer.
          </TextMask>
        </motion.div>
      ) : (
        <motion.div className={titleClasses}>
          <motion.h1 layout="position" layoutId="hero-card-title-1">
            Hello, I&apos;m Mahmoud.
          </motion.h1>
          <motion.h1 layout="position" layoutId="hero-card-title-2">
            I&apos;m a Fullstack Engineer.
          </motion.h1>
        </motion.div>
      )}
      {!shouldShowIntro && (
        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1, duration: 2, ease } }}
          transition={{ delay: 1, duration: 1, ease }}
          className="pointer-events-none z-10 max-w-xl flex-1 text-lg font-normal leading-relaxed tracking-wide"
        >
          I enjoy problem solving and making ideas come to life.
          <br />
          <br />
          I&apos;m a Fullstack Engineer at{' '}
          <a
            href="https://nexxt.in"
            className="pointer-events-auto text-blue-700 hover:underline dark:text-blue-400"
            target="_blank"
          >
            Nexxt Intelligence
          </a>
          . I was previously Lead Developer at{' '}
          <a
            href="https://goodable.co"
            className="pointer-events-auto text-blue-700 hover:underline dark:text-blue-400"
            target="_blank"
          >
            Goodable
          </a>
          , and 2x Founding Engineer, most recently at{' '}
          <a
            href="https://callmi.co"
            className="pointer-events-auto text-blue-700 hover:underline dark:text-blue-400"
            target="_blank"
          >
            Callmi
          </a>{' '}
          (acquired by{' '}
          <a
            href="https://www.linkedin.com/feed/update/urn:li:activity:7197098591293759488/"
            className="pointer-events-auto text-blue-700 hover:underline dark:text-blue-400"
            target="_blank"
          >
            Brinc
          </a>
          ).
          <br /> Before that, I was an{' '}
          <a
            target="_blank"
            className="pointer-events-auto text-blue-700 hover:underline dark:text-blue-400"
            href="https://generalassemb.ly/instructors/mahmoud-el-shawa/28943"
          >
            Instructional Associate
          </a>{' '}
          at General Assembly.
        </motion.p>
      )}
      {!shouldShowIntro && (
        <motion.div
          initial={reduced ? false : 'hidden'}
          animate="visible"
          variants={heroCardVariants}
          className="pointer-events-none relative flex flex-col items-center gap-4 self-center justify-self-end md:flex-row md:self-start"
        >
          <motion.button
            aria-haspopup="dialog"
            layoutId="contact"
            onClick={onContact}
            whileHover="hover"
            whileTap="tap"
            variants={contactModalButtonVariants}
            transition={{ duration: 0.6, ease }}
            style={{ borderRadius: 40 }}
            className="pointer-events-auto relative z-20 bg-black px-12 py-3 font-medium text-white"
          >
            <motion.span
              className="block"
              layout="position"
              layoutId="contact-me-heading"
            >
              Contact me
            </motion.span>
          </motion.button>
          <motion.div
            variants={socialsContainerVariants}
            initial={reduced ? false : 'hidden'}
            animate="visible"
            className="pointer-events-auto"
          >
            <ProfileLinks />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
