import { useState } from 'react'
import { motion } from 'framer-motion'
import { personal } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewport } from './motion'

const focusAreas = [
  { no: '01', title: 'SaaS Platforms', desc: 'Multi-tenant, scalable products.' },
  { no: '02', title: 'Full-Stack Apps', desc: 'React, Node, PostgreSQL, Prisma.' },
  { no: '03', title: 'AI Applications', desc: 'LLM-powered features & workflows.' },
  { no: '04', title: 'Enterprise Tools', desc: 'CRM, ERP & operations dashboards.' },
]

/** Portrait frame. Drops in /profile.jpg when present; otherwise a stark monogram placeholder. */
function PhotoFrame() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative w-full border border-white/20 bg-black">
      <span className="label absolute left-4 top-4 z-10">Portrait</span>
      <span className="label absolute right-4 top-4 z-10">JS — 01</span>
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {!failed ? (
          <img
            src="/profile.jpg"
            alt={personal.name}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover grayscale"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center">
            <span className="font-display text-[7rem] font-bold leading-none text-white/15">JS</span>
            <span className="label mt-4">Add /public/profile.jpg</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="section-pad">
        <SectionHeading
          index="01 — About"
          eyebrow="Who I Am"
          title={'Engineering software\nthat drives business'}
          align="left"
        />

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
          >
            <PhotoFrame />
          </motion.div>

          {/* Text + focus areas */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.p
              variants={fadeUp}
              className="max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl"
            >
              {personal.about}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 rule" />

            <div className="mt-2 divide-y divide-white/10">
              {focusAreas.map(({ no, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group flex items-baseline gap-5 py-5 transition-colors hover:bg-white/[0.03] sm:gap-8"
                >
                  <span className="label shrink-0">{no}</span>
                  <h3 className="w-44 shrink-0 font-display text-lg font-semibold uppercase text-white sm:w-56 sm:text-xl">
                    {title}
                  </h3>
                  <p className="text-sm text-white/50 sm:text-base">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
