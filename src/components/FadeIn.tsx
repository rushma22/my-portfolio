import { motion, type UseInViewOptions } from 'framer-motion'
import type { CSSProperties, ReactNode } from 'react'

type FadeInProps = {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  duration?: number
  x?: number
  y?: number
  as?: keyof HTMLElementTagNameMap
}

const viewport: UseInViewOptions = { once: true, margin: '50px', amount: 0 }

export function FadeIn({
  children,
  className,
  style,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
}: FadeInProps) {
  const MotionTag = motion.create(as)

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewport}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionTag>
  )
}
