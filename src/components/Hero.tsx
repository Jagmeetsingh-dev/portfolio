import { motion } from 'framer-motion'
import { personal } from '../data/portfolio'
import StarField from './StarField'

const [firstName, ...rest] = personal.name.split(' ')
const lastName = rest.join(' ')

/**
 * Brutalist / minimalist / architectural hero.
 * Pure black, sparse static star field, dominant name typography,
 * strong grid, generous empty space. The only motion is a single
 * subtle fade-in on load.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black text-white"
    >
      <StarField />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 sm:px-8 lg:px-10"
      >
        {/* Top meta row */}
        <div className="flex items-center justify-between pt-32 font-mono text-[11px] uppercase tracking-[0.35em] text-white/55">
          <span>Portfolio</span>
          <span className="hidden sm:inline">{personal.location.split('·')[0].trim()}</span>
          <span>2026</span>
        </div>

        {/* Dominant name */}
        <div className="flex flex-1 flex-col justify-center py-20">
          <h1 className="font-display font-bold uppercase leading-[0.86] tracking-[-0.02em] text-white">
            <span className="block text-[clamp(3.25rem,13vw,12rem)]">{firstName}</span>
            <span className="block text-[clamp(3.25rem,13vw,12rem)] text-white/55">{lastName}</span>
          </h1>
        </div>

        {/* Baseline: structural rule + single subtext */}
        <div className="pb-16">
          <div className="h-px w-full bg-white/15" />
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-mono text-sm uppercase tracking-[0.22em] text-white/70">
              {personal.title}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/50">
              Scroll
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
