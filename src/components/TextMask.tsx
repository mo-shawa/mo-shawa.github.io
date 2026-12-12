import { useIntroContext } from '@/contexts/introContext'
import { motion } from 'framer-motion'
import { textMaskVariants, textMaskChildVariants } from '@/utils/framer'
import { useState } from 'react'

type TextMaskProps = {
  children: string
  className?: string
  delay?: number
  type?: 'word' | 'letter'
  layoutId?: string
}

export default function TextMask({
  children,
  className,
  delay = 0,
  type = 'word',
  layoutId,
}: TextMaskProps) {
  // Bumped on click to replay the animation. A counter avoids calling
  // crypto.randomUUID() on every render (it also throws on non-HTTPS origins).
  const [key, setKey] = useState(0)
  const { reduced } = useIntroContext()
  if (reduced) return <div className={className}>{children}</div>
  const splitOn = type === 'word' ? ' ' : ''

  return (
    <motion.div
      className={`relative cursor-pointer overflow-hidden pb-[0.2em] ${className}`}
      initial="hidden"
      animate="visible"
      exit="exit"
      key={key}
      onClick={() => setKey((k) => k + 1)}
      variants={textMaskVariants}
      custom={delay}
      layoutId={layoutId}
    >
      {children.split(splitOn).map((child, i) => (
        <motion.span
          key={i}
          variants={textMaskChildVariants}
          className="inline-block py-0"
        >
          {child}
          {type === 'word' && <>&nbsp;</>}
        </motion.span>
      ))}
    </motion.div>
  )
}
