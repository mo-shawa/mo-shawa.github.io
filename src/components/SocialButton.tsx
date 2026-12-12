import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

import { socialsVariants } from '@/utils/framer'
import GithubSVG from '../../public/github.svg'
import LinkedInSVG from '../../public/linkedin.svg'

type Props = {
  href: string
  label: string
  children: ReactNode
  linkedIn?: boolean
}

function SocialButton({ href, label, children, linkedIn }: Props) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      title={label}
      target="_blank"
      rel="noopener noreferrer"
      variants={socialsVariants}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white fill-black shadow-sm transition-colors hover:fill-white dark:border-zinc-700 dark:bg-zinc-800 dark:fill-zinc-200 ${
        linkedIn
          ? 'hover:bg-linkedin'
          : 'hover:bg-github dark:hover:bg-zinc-600'
      }`}
    >
      {children}
    </motion.a>
  )
}

export function ProfileLinks() {
  return (
    <div className="flex items-center gap-4">
      <SocialButton href="https://github.com/mo-shawa" label="GitHub">
        <GithubSVG className="h-5 w-5" />
      </SocialButton>
      <SocialButton
        href="https://linkedin.com/in/mo-shawa"
        label="LinkedIn"
        linkedIn
      >
        <LinkedInSVG />
      </SocialButton>
    </div>
  )
}

export function ProjectLinks({ project }: { project: Project }) {
  const { name, github, deployment, deadDeployment, deploymentTooltip } =
    project
  return (
    <>
      {github && (
        <motion.div layoutId={`github-${name}`}>
          <SocialButton href={github} label={`${name} on GitHub`}>
            <GithubSVG className="h-5 w-5" />
          </SocialButton>
        </motion.div>
      )}
      <motion.div layoutId={`deployment-${name}`}>
        {deadDeployment ? (
          <span
            className="max-w-20 block text-center text-xs text-zinc-600 dark:text-zinc-300"
            title={deploymentTooltip}
          >
            Archived
          </span>
        ) : (
          <SocialButton href={deployment} label={`Visit ${name}`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
              <path
                fillRule="evenodd"
                d="M15.75 2.25H21a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0V4.81L8.03 17.03a.75.75 0 01-1.06-1.06L19.19 3.75h-3.44a.75.75 0 010-1.5zm-10.5 4.5a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V10.5a.75.75 0 011.5 0v8.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V8.25a3 3 0 013-3h8.25a.75.75 0 010 1.5H5.25z"
                clipRule="evenodd"
              />
            </svg>
          </SocialButton>
        )}
      </motion.div>
    </>
  )
}
