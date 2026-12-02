import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type CSSProperties, type ReactNode } from 'react'

type AnimatedTextProps = {
  text: string
  className?: string
  style?: CSSProperties
}

function Char({
  char,
  index,
  total,
  progress,
}: {
  char: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = Math.min(1, (index + 1) / total)
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  const isSpace = char === ' '

  return (
    <span className={isSpace ? 'relative inline-block w-[0.32em]' : 'relative inline-block'}>
      <span className="invisible">{isSpace ? '\u00A0' : char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {isSpace ? '\u00A0' : char}
      </motion.span>
    </span>
  )
}

export function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const total = text.length
  const nodes: ReactNode[] = []
  let word: { char: string; index: number }[] = []

  const flush = (key: string) => {
    if (word.length === 0) return
    const chars = word
    word = []
    nodes.push(
      <span key={key} className="inline-block">
        {chars.map((item) => (
          <Char
            key={item.index}
            char={item.char}
            index={item.index}
            total={total}
            progress={scrollYProgress}
          />
        ))}
      </span>,
    )
  }

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    if (char === ' ') {
      flush(`w-${i}`)
      nodes.push(
        <Char key={`s-${i}`} char=" " index={i} total={total} progress={scrollYProgress} />,
      )
    } else {
      word.push({ char, index: i })
    }
  }
  flush('end')

  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      <span aria-hidden="true">{nodes}</span>
    </p>
  )
}
