import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Project } from '../data'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="project-card card-standard"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className={`project-image card-standard ${project.accent}`}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" width="1200" height="850" />
        <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="project-image-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
      </div>
      <div className="project-meta">
        <div><p className="project-category">{project.category}</p><h3 className="type-subheading">{project.name}</h3></div>
        <p className="project-summary">{project.summary}</p>
      </div>
    </motion.article>
  )
}
