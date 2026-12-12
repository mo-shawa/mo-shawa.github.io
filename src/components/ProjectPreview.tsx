import { useIntroContext } from '@/contexts/introContext'
import { motion } from 'framer-motion'
import Image from 'next/image'

import { projectPreviewVariants } from '@/utils/framer'
import CullerCard from './CullerCard'
import { ProjectLinks } from './SocialButton'

type Props = {
  project: Project
  onOpen: () => void
  gradient: string
}

export function ProjectImage({ project }: { project: Project }) {
  return (
    <motion.span className="block" layoutId={`image-${project.name}`}>
      {project.image === 'culler' ? (
        <CullerCard />
      ) : (
        <Image
          className="aspect-video w-full"
          src={project.image}
          alt={project.name}
          width={768}
          height={432}
          quality={100}
        />
      )}
    </motion.span>
  )
}

export default function ProjectPreview({ project, onOpen, gradient }: Props) {
  const { reduced } = useIntroContext()
  const { name, year } = project
  return (
    <motion.div
      layoutId={`card-${name}`}
      id={name}
      initial={reduced ? false : 'hidden'}
      animate={reduced ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover="hover"
      style={{ borderRadius: 24, background: gradient }}
      className="relative overflow-clip"
      variants={projectPreviewVariants}
    >
      <button
        aria-label={name}
        aria-haspopup="dialog"
        onClick={onOpen}
        className="flex h-full w-full flex-col text-left focus-visible:outline-offset-[-4px]"
      >
        <span className="block w-full flex-1 px-6 py-6 sm:px-10">
          <motion.span
            layoutId={`year-${name}`}
            layout="position"
            className="block text-sm font-light text-gray-600 dark:text-gray-300"
          >
            {year}
          </motion.span>
          <motion.span
            layoutId={`title-${name}`}
            layout="position"
            className="block text-3xl font-medium"
          >
            {name}
          </motion.span>
        </span>
        <span className="block w-full">
          <ProjectImage project={project} />
        </span>
      </button>
      <motion.div
        className="absolute bottom-0 right-0 flex flex-col items-center gap-4 rounded-tl-3xl p-4 shadow dark:shadow-black/30 sm:p-6"
        style={{ background: gradient }}
        layoutId={`socials-${name}`}
      >
        <ProjectLinks project={project} />
      </motion.div>
    </motion.div>
  )
}
