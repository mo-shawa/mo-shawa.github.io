import { motion } from 'framer-motion'
import { useState } from 'react'

import { ease } from '@/utils/framer'
import Dialog from './Dialog'
import { ProfileLinks } from './SocialButton'

const email = 'mahmoud@shawa.dev'

export default function ContactModal({ onDismiss }: { onDismiss: () => void }) {
  const [copy, setCopy] = useState<'idle' | 'pending' | 'copied' | 'failed'>(
    'idle'
  )

  async function copyEmail() {
    setCopy('pending')
    try {
      await navigator.clipboard.writeText(email)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <Dialog titleId="contact-title" onDismiss={onDismiss}>
      <motion.div
        layoutId="contact"
        style={{ borderRadius: 40 }}
        transition={{ layout: { duration: 0.5, ease } }}
        className="relative flex min-w-0 max-w-3xl flex-col gap-5 bg-black p-7 text-white sm:gap-8 sm:p-12"
      >
        <motion.h2
          id="contact-title"
          layout="position"
          layoutId="contact-me-heading"
          className="pr-20 text-xl font-medium"
        >
          Contact me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className="flex flex-col gap-4 sm:gap-6"
        >
          <button
            onClick={onDismiss}
            className="absolute right-6 top-6 rounded-full border border-white/50 px-4 py-2 text-sm hover:bg-white/20 sm:right-12 sm:top-10"
          >
            Close
          </button>
          <p className="text-base font-normal sm:text-lg">
            I&apos;m currently open to new opportunities, so feel free to reach
            out to me if you have any questions or just want to say hi 😁
          </p>
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={`mailto:${email}`}
                className="select-text break-all underline underline-offset-4"
              >
                {email}
              </a>
              <button
                onClick={copyEmail}
                disabled={copy === 'pending'}
                className="rounded-full border border-white/50 px-4 py-2 text-sm hover:bg-white/20"
              >
                Copy email
              </button>
            </div>
            <p
              role="status"
              className="mt-2 min-h-[1.25rem] text-sm text-white/80"
            >
              {copy === 'copied' && 'Copied!'}
              {copy === 'failed' && 'Please copy manually.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-between">
            <a
              download="Mahmoud_Shawa-Resume"
              href="/resume.pdf"
              className="rounded-full px-2 py-3 hover:bg-white/20"
            >
              Resume ↓
            </a>
            <ProfileLinks />
            <a
              href={`mailto:${email}`}
              className="rounded-full px-2 py-3 hover:bg-white/20"
            >
              Email me ↗
            </a>
          </div>
        </motion.div>
      </motion.div>
    </Dialog>
  )
}
