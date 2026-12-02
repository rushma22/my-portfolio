import { useEffect, useRef, useState, type ReactNode } from 'react'

type MagnetProps = {
  children: ReactNode
  className?: string
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
}

export function Magnet({
  children,
  className,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)
  const active = useRef(false)
  const [transform, setTransform] = useState('translate3d(0px, 0px, 0)')
  const [transition, setTransition] = useState(inactiveTransition)

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const inside =
        event.clientX > rect.left - padding &&
        event.clientX < rect.right + padding &&
        event.clientY > rect.top - padding &&
        event.clientY < rect.bottom + padding

      if (inside) {
        active.current = true
        setTransition(activeTransition)
        setTransform(
          `translate3d(${(event.clientX - centerX) / strength}px, ${(event.clientY - centerY) / strength}px, 0)`,
        )
      } else if (active.current) {
        active.current = false
        setTransition(inactiveTransition)
        setTransform('translate3d(0px, 0px, 0)')
      }
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [padding, strength, activeTransition, inactiveTransition])

  return (
    <div ref={ref} className={className} style={{ transform, transition, willChange: 'transform' }}>
      {children}
    </div>
  )
}
