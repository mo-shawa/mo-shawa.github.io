import { useIntroContext } from '@/contexts/introContext'
import { motion } from 'framer-motion'

import { ease, techPillContainerVariants } from '@/utils/framer'
import Dialog from './Dialog'
import Pill from './Pill'
import { ProjectImage } from './ProjectPreview'
import { ProjectLinks } from './SocialButton'

type Props = {
  project: Project
  onDismiss: () => void
}

export default function ProjectModal({ project, onDismiss }: Props) {
  const { reduced } = useIntroContext()
  const { name, year, description, technologies, deploymentTooltip } = project

  return (
    <Dialog titleId="project-title" onDismiss={onDismiss}>
      <motion.div
        layoutId={`card-${name}`}
        transition={{ duration: 0.5, ease }}
        style={{ borderRadius: 24 }}
        className="relative min-w-0 max-w-3xl bg-white dark:bg-zinc-900"
      >
        <div className="flex flex-col gap-4 px-6 py-6 sm:px-10">
          <button
            aria-label="Close project"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-red-700 shadow hover:bg-red-700 hover:text-white dark:bg-zinc-800 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
            onClick={onDismiss}
          >
            ×
          </button>
          <motion.p
            className="pr-10 text-sm font-light text-gray-600 dark:text-gray-300"
            layout="position"
            layoutId={`year-${name}`}
          >
            {year}
          </motion.p>
          <motion.h2
            id="project-title"
            layout="position"
            layoutId={`title-${name}`}
            className="text-3xl font-medium"
          >
            {name}
          </motion.h2>
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-light"
          >
            {description}
          </motion.p>
        </div>
        <ProjectImage project={project} />
        <motion.div
          layoutId={`socials-${name}`}
          className="flex flex-wrap items-center justify-between gap-4 p-6"
        >
          <motion.div
            className="flex flex-1 flex-wrap gap-2 sm:gap-4"
            initial={reduced ? false : 'hidden'}
            animate="visible"
            variants={techPillContainerVariants}
          >
            {technologies.map((tech) => (
              <Pill key={tech}>{tech}</Pill>
            ))}
          </motion.div>
          <div className="flex items-center gap-3">
            <ProjectLinks project={project} />
          </div>
          {deploymentTooltip && (
            <p className="w-full text-sm">{deploymentTooltip}</p>
          )}
        </motion.div>
      </motion.div>
    </Dialog>
  )
}
