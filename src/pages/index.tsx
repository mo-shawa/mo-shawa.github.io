import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import ContactModal from '@/components/ContactModal'
import HeroCard from '@/components/HeroCard'
import Intro from '@/components/Intro'
import ProjectModal from '@/components/ProjectModal'
import ProjectPreview from '@/components/ProjectPreview'
import Testimonial from '@/components/Testimonial'
import TextMask from '@/components/TextMask'
import { useIntroContext } from '@/contexts/introContext'
import projectData from '@/data/projects'
import testimonialData from '@/data/student-testimonials'
import { genGradient } from '@/utils/culler'
import {
  ease,
  projectContainerVariants,
  testimonialsContainerVariants,
} from '@/utils/framer'
import { useTheme } from '@/contexts/themeContext'

const dataButtonProps = {
  exit: { opacity: 0, x: 30, transition: { ease } },
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0, transition: { ease } },
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  className:
    'pointer-events-auto rounded-full px-6 py-3 font-medium bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 hover:bg-orange-200 hover:text-zinc-900 dark:hover:bg-indigo-900 dark:hover:text-indigo-100 dark:hover:border-indigo-800 transition-colors duration-300 flex items-center justify-center gap-1 group mx-auto sm:ml-auto sm:mr-0',
}

export default function Home() {
  const { stage, setStage, reduced } = useIntroContext()
  const [showProjects, setShowProjects] = useState(true)
  const [dialog, setDialog] = useState<Project | 'contact' | null>(null)
  const dismiss = () => setDialog(null)
  const heading = showProjects ? 'Projects' : 'Testimonials'

  const { theme } = useTheme()
  const gradients = useMemo<ReturnType<typeof genGradient>[]>(() => {
    if (theme === 'dark') {
      return projectData.map(() =>
        genGradient({
          direction: 'to bottom right',
          type: 'rgb',
          minR: 20,
          maxR: 50,
          minG: 20,
          maxG: 50,
          minB: 25,
          maxB: 65,
          base: 'rgb(24, 24, 27)',
        })
      )
    }
    return projectData.map(() =>
      genGradient({
        direction: 'to bottom right',
        type: 'rgb',
        minB: 242,
        minG: 242,
        minR: 242,
      })
    )
  }, [theme])

  if (stage === 'intro') return <Intro />

  const projects = stage === 'ready' && (
    <motion.section
      key="projects-container"
      initial={reduced ? false : 'hidden'}
      animate="visible"
      variants={projectContainerVariants}
      exit={{ opacity: 0 }}
      className="relative mx-auto my-4 grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-2"
    >
      {projectData.map((project, idx) => (
        <ProjectPreview
          project={project}
          onOpen={() => setDialog(project)}
          key={project.name}
          gradient={gradients[idx]}
        />
      ))}
    </motion.section>
  )

  const testimonials = (
    <motion.section
      key="testimonials-container"
      initial={reduced ? false : 'hidden'}
      animate="visible"
      variants={testimonialsContainerVariants}
      exit={{ opacity: 0 }}
      className="mx-auto my-4 grid max-w-7xl  grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,_minmax(16rem,_1fr))]"
    >
      {testimonialData.map((testimonial, idx) => (
        <Testimonial key={idx} text={testimonial} />
      ))}
    </motion.section>
  )

  return (
    <>
      <motion.section
        layout
        className="mx-auto mb-4 grid max-w-7xl grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]"
      >
        <HeroCard onContact={() => setDialog('contact')} />
        <motion.div
          initial={reduced ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1, ease }}
          onAnimationComplete={() => {
            if (stage === 'entering') setStage('settling')
          }}
          className="min-h-[28rem] rounded-3xl bg-[url('/me2.webp')]  bg-cover bg-center brightness-125 grayscale saturate-[0.8] filter transition-[filter,box-shadow] duration-500 hover:rounded-3xl hover:shadow-xl  hover:brightness-100 hover:grayscale-0 dark:brightness-90"
        ></motion.div>
      </motion.section>
      <motion.div className=" mx-auto flex w-full max-w-7xl flex-col items-center gap-4 rounded-3xl p-4 transition-colors duration-500 sm:flex-row">
        <AnimatePresence mode="wait">
          <TextMask key={heading} type="letter" className="text-3xl">
            {heading}
          </TextMask>
        </AnimatePresence>
        <motion.button
          onClick={() => setShowProjects((current) => !current)}
          {...dataButtonProps}
        >
          {showProjects ? 'Testimonials' : 'Projects'}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            className="m-0 ml-1.5 mt-0.5 w-2.5 fill-zinc-700 p-0 transition-colors duration-300 group-hover:fill-white dark:fill-zinc-300"
          >
            <path d="M440.6 273.4c4.7-4.5 7.4-10.8 7.4-17.4s-2.7-12.8-7.4-17.4l-176-168c-9.6-9.2-24.8-8.8-33.9 .8s-8.8 24.8 .8 33.9L364.1 232 24 232c-13.3 0-24 10.7-24 24s10.7 24 24 24l340.1 0L231.4 406.6c-9.6 9.2-9.9 24.3-.8 33.9s24.3 9.9 33.9 .8l176-168z"></path>
          </svg>
        </motion.button>
      </motion.div>
      <AnimatePresence mode="wait">
        {showProjects ? projects : testimonials}
      </AnimatePresence>
      <AnimatePresence>
        {dialog === 'contact' ? (
          <ContactModal key="contact" onDismiss={dismiss} />
        ) : (
          dialog && (
            <ProjectModal
              key={dialog.name}
              project={dialog}
              onDismiss={dismiss}
            />
          )
        )}
      </AnimatePresence>
    </>
  )
}
