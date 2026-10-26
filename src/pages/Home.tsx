import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import ProjectCard from '../components/ProjectCard'
import SectionHeading from '../components/SectionHeading'
import { benefits, processSteps, projects, services } from '../data'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb--one" aria-hidden="true" />
        <div className="hero-orb hero-orb--two" aria-hidden="true" />
        <div className="hero-content container">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-dot" />INDEPENDENT DIGITAL STUDIO · SOUTH AFRICA</span>
            <h1 className="type-hero-heading">Digital, made<br /><span>deliberate.</span></h1>
            <p className="hero-intro type-body">We build thoughtful digital experiences that help ambitious businesses move forward with confidence.</p>
            <div className="hero-actions">
              <Link to="/contact" className="button button--primary">Start a conversation <ArrowUpRight size={17} /></Link>
              <Link to="/portfolio" className="text-link">Explore our work <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.85, delay: 0.15 }}>
            <div className="hero-art-glow" />
            <div className="orbit orbit--outer" /><div className="orbit orbit--inner" />
            <div className="art-core"><span className="art-monogram">B</span><span className="art-core-label">DIGITAL<br />WITH INTENT</span></div>
            <span className="orbit-chip orbit-chip--one">DESIGN</span>
            <span className="orbit-chip orbit-chip--two">DEVELOP</span>
            <span className="orbit-chip orbit-chip--three">GROW</span>
            <span className="art-spark art-spark--one">✳</span><span className="art-spark art-spark--two">✳</span>
          </motion.div>
        </div>
        <a className="hero-scroll" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <div className="hero-bottom container"><span>STRATEGY <i>·</i> DESIGN <i>·</i> TECHNOLOGY</span></div>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="container intro-layout">
          <span className="eyebrow"><span className="eyebrow-dot" />A BETTER KIND OF DIGITAL</span>
          <div className="intro-copy">
            <h2 className="type-section-heading">Good digital doesn’t just look different. <span>It moves your business forward.</span></h2>
            <p className="type-body">We bring clarity to the complicated, turning your ideas into purposeful websites and digital products. Every detail has a reason. Every experience is built around the people using it.</p>
            <Link to="/about" className="text-link">Get to know BDS <ArrowRight size={16} /></Link>
          </div>
         </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO" title={<>Digital that does<br />the work.</>} description="From first impression to everyday operation, we help your business show up at its best." />
          <div className="services-grid">
            {services.slice(0, 4).map(({ title, description, icon: Icon, number }, index) => (
              <motion.article className="service-card card-standard" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <div className="service-card-top"><span>{number}</span><Icon size={23} strokeWidth={1.6} /></div>
                <h3 className="type-service-card">{title}</h3><p className="type-body">{description}</p>
                <span className="service-card-line" />
              </motion.article>
            ))}
          </div>
          <div className="section-link"><Link to="/services" className="text-link">See everything we do <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="benefits-section section-pad">
        <div className="container benefits-layout">
          <div className="benefits-intro">
            <SectionHeading eyebrow="WHY BERGH" title={<>Good work.<br />Good people.<br /><span>No guesswork.</span></>} description="The best outcomes come from getting the fundamentals right and working together, not adding complexity for its own sake." />
            <Link to="/about" className="text-link">Our approach <ArrowRight size={16} /></Link>
          </div>
          <div className="benefit-list">
            {benefits.map(({ title, detail, icon: Icon }, index) => (
              <motion.div className="benefit-item card-standard" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="benefit-icon"><Icon size={20} /></div><div><h3 className="type-subheading">{title}</h3><p className="type-body">{detail}</p></div><Check className="benefit-check" size={17} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section section-pad">
        <div className="container">
          <div className="work-heading"><SectionHeading eyebrow="SELECTED WORK" title="Made with purpose." description="A glimpse at digital experiences created with care and intention." /><Link to="/portfolio" className="text-link work-all">View all projects <ArrowRight size={16} /></Link></div>
          <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
          <p className="work-note">Selected project showcases. Project descriptions are illustrative and do not imply performance claims.</p>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="HOW WE WORK" title={<>A little structure.<br />A lot of collaboration.</>} description="Clear steps, open conversations and thoughtful decisions from day one." />
          <div className="process-grid">
            {processSteps.map((step, index) => <motion.article className="process-step card-standard" key={step.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <span className="process-number">{step.number}</span><span className="process-connector" /><h3 className="type-subheading">{step.title}</h3><p className="type-body">{step.detail}</p>
            </motion.article>)}
          </div>
        </div>
      </section>

      <section className="pricing-section section-pad">
        <div className="container pricing-layout">
          <SectionHeading eyebrow="A CLEAR STARTING POINT" title={<>Thoughtful work.<br />Transparent scope.</>} description="Every business and project is different. We shape the right solution around your goals, then provide a clear proposal before work begins." />
          <div className="pricing-card card-featured">
            <span className="pricing-tag">NO SURPRISES</span><h3 className="type-pricing-card">Built around your brief.</h3>
            <p className="type-body">Whether you’re starting fresh or improving what you have, we’ll help you understand the right next step and what it will take.</p>
            <ul><li><Check size={16} />A discovery conversation</li><li><Check size={16} />A tailored project scope</li><li><Check size={16} />Clear, upfront pricing</li></ul>
            <Link to="/contact" className="button button--primary">Request a proposal <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <div className="container quote-inner card-featured"><span className="eyebrow"><span className="eyebrow-dot" />CLIENT WORDS</span><h2>Good partnerships deserve to be heard.</h2><p>We only share client feedback with permission. As approved stories become available, you’ll hear directly from the people behind the work.</p></div>
      </section>
      <div className="container"><CTA /></div>
    </>
  )
}
