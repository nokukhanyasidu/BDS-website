import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data'

export default function Portfolio() {
  return (
    <>
      <section className="page-hero page-hero--short">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><span className="eyebrow"><span className="eyebrow-dot" />SELECTED WORK</span><h1 className="type-hero-heading">Different businesses.<br /><span>One thoughtful approach.</span></h1><p className="type-body">Digital experiences shaped around the people and businesses they’re made for.</p></div>
      </section>
      <section className="portfolio-section section-pad">
        <div className="container"><SectionHeading eyebrow="A FEW GOOD PROJECTS" title="Made with purpose." description="A selection of projects across commerce, retail and digital products." />
          <div className="projects-grid projects-grid--portfolio">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
          <p className="work-note">Project summaries and imagery are placeholders pending approved case-study content. No client endorsements or performance results are claimed.</p>
        </div>
      </section>
      <section className="portfolio-approach section-pad"><div className="container portfolio-approach-inner"><div><span className="eyebrow"><span className="eyebrow-dot" />THE WORK BEHIND THE WORK</span><h2 className="type-section-heading">Strong outcomes start with <span>good questions.</span></h2></div><p className="type-body">We take time to understand the challenge before we reach for a solution. That’s how every project gets an experience that feels true to the business behind it.</p><Link to="/services" className="text-link">Explore our services <ArrowUpRight size={16} /></Link></div></section>
      <div className="container"><CTA /></div>
    </>
  )
}
