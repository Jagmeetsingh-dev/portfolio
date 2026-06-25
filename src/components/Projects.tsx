import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { projects, type Project } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewport } from './motion'
import ProjectPreview from './ProjectPreview'
import ProjectMockup from './ProjectMockup'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = project.featured
  return (
    <motion.article
      variants={fadeUp}
      className={`group relative flex flex-col border border-white/15 bg-black transition-colors duration-300 hover:border-white/40 ${
        featured ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Media / preview */}
      <div
        className={`relative flex items-center justify-center overflow-hidden border-b border-white/15 ${
          featured ? 'lg:w-[55%] lg:border-b-0 lg:border-r' : ''
        }`}
      >
        {project.image ? (
          <div className="relative aspect-[21/10] w-full overflow-hidden bg-black">
            <ProjectPreview project={project} />
          </div>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <div className="absolute inset-0">
              <ProjectMockup accent="#ffffff" />
            </div>
          </div>
        )}
        {featured && (
          <span className="label absolute left-4 top-4 bg-black/70 px-2 py-1 backdrop-blur">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col p-7 sm:p-9 ${featured ? 'lg:justify-center' : ''}`}>
        <div className="flex items-center justify-between">
          <span className="label">{project.tagline}</span>
          <span className="label">{String(index + 1).padStart(2, '0')}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-3xl">
          {project.name}
        </h3>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">
          {project.description}
        </p>

        {/* Features */}
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {project.features.map((f) => (
            <span key={f} className="font-mono text-xs uppercase tracking-wider text-white/60">
              — {f}
            </span>
          ))}
        </div>

        {/* Tech */}
        <div className="mt-6 rule" />
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/55">
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.demo} target="_blank" rel="noreferrer noopener" className="b-btn-solid">
            <ExternalLink size={15} />
            Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noreferrer noopener" className="b-btn">
            <Github size={15} />
            Code
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="section-pad">
        <SectionHeading
          index="02 — Work"
          eyebrow="Selected Projects"
          title={'Projects that solve\nreal problems'}
          align="left"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-16 grid gap-6 lg:grid-cols-2"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
