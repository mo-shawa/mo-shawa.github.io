import { useRef } from 'react'

import { Coordinates, handleCullerCardMouseMove } from '@/utils/culler'

export default function CullerCard() {
  const ref = useRef<HTMLSpanElement>(null)
  const cursor = useRef<Coordinates>({
    x: 0,
    y: 0,
  })

  function setCursor(newCursor: Coordinates) {
    cursor.current = newCursor
  }

  return (
    <span className="block bg-white dark:bg-zinc-900">
      <span
        ref={ref}
        className="relative block aspect-video h-full w-full bg-slate-50 transition-colors duration-500 dark:bg-zinc-800"
        onMouseMove={(e) =>
          handleCullerCardMouseMove(e, ref, cursor, setCursor)
        }
      >
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-thin text-zinc-400 dark:text-zinc-500">
          Tap or mouse over
        </span>
      </span>
    </span>
  )
}
