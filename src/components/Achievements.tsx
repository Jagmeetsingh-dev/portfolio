import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { achievements } from '../data/portfolio'
import { fadeUp, stagger, viewport } from './motion'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Achievements() {
  return (
    <section className="relative border-t border-white/10 py-20 sm:py-28">
      <div className="section-pad">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid grid-cols-2 border-t border-l border-white/15 lg:grid-cols-4"
        >
          {achievements.map((a) => (
            <motion.div
              key={a.label}
              variants={fadeUp}
              className="border-b border-r border-white/15 p-7 sm:p-9"
            >
              <p className="font-display text-5xl font-bold leading-none text-white sm:text-6xl">
                <Counter value={a.value} suffix={a.suffix} />
              </p>
              <p className="label mt-4">{a.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
