'use client'

// CountUp animates a number from 0 → end when the element scrolls into view.
//
// C analogy:
//   - IntersectionObserver  ≈  hardware interrupt (fires when element is visible)
//   - requestAnimationFrame ≈  timer interrupt at ~60 Hz
//   - hasAnimated ref       ≈  a one-shot flag register (set once, never reset)
//   - ease-out cubic        ≈  a nonlinear transfer function for smooth deceleration

import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  end: number
  duration?: number   // ms
  prefix?: string
  suffix?: string
  className?: string
}

export default function CountUp({
  end,
  duration = 1800,
  prefix = '',
  suffix = '',
  className = '',
}: CountUpProps) {
  const [count, setCount] = useState(0)
  const elementRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)   // one-shot flag — only animate once

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true

          const startTime = performance.now()

          const tick = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease-out cubic: fast start, smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * end))
            if (progress < 1) requestAnimationFrame(tick)
          }

          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.5 }
    )

    const el = elementRef.current
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={elementRef} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
