import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from './motion'

type Props = {
  index?: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: Props) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-4xl'}
    >
      <motion.div
        variants={fadeUp}
        className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : ''}`}
      >
        {index && <span className="label">{index}</span>}
        <span className="label">{eyebrow}</span>
      </motion.div>

      <motion.h2
        variants={fadeUp}
        className="mt-5 whitespace-pre-line font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/50"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
