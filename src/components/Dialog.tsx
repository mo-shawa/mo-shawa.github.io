import { motion } from 'framer-motion'
import { useLayoutEffect, useRef, type ReactNode } from 'react'

import { ease } from '@/utils/framer'

type Props = {
  titleId: string
  onDismiss: () => void
  children: ReactNode
}

export default function Dialog({ titleId, onDismiss, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  // Remain modal through the shared layout exit. Closing on unmount
  // lets the browser restore focus to the button that opened us.
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <motion.dialog
      ref={ref}
      aria-labelledby={titleId}
      layoutScroll
      className="fixed inset-0 m-0 block h-full max-h-none w-full max-w-none overflow-y-auto overscroll-contain border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent"
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-black/30 backdrop-blur-md dark:bg-black/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease }}
      />
      <div
        className="relative flex min-h-full items-center justify-center px-4 py-8"
        onClick={(event) => {
          if (event.target === event.currentTarget) onDismiss()
        }}
      >
        {children}
      </div>
    </motion.dialog>
  )
}
