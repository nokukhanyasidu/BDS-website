import { ArrowRight, Check } from 'lucide-react'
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
        <div className="hero-content container">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="type-hero-heading">Build online.<br /><span>Grow with purpose.</span></h1>
            <p className="hero-intro type-body">We help small businesses build a stronger online presence with professional websites, online stores, marketplace support and ongoing technical care.</p>
            <div className="hero-actions">
              <Link to="/contact" className="button button--primary">Start a conversation</Link>
              <Link to="/portfolio" className="text-link">Explore our work <ArrowRight size={16} /></Link>
            </div>
          </motion.div>
        </div>
        <div className="hero-bottom container"><span>STRATEGY <i>·</i> DESIGN <i>·</i> TECHNOLOGY</span></div>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="container intro-layout">
          <span className="eyebrow"><span className="eyebrow-dot" />A PRACTICAL DIGITAL PARTNER</span>
          <div className="intro-copy">
            <h2 className="type-section-heading">Build a clearer online presence. <span>Then keep it growing.</span></h2>
            <p className="type-body">Bergh Digital Solutions is a practical technology partner for small businesses: building the digital foundations, supporting day-to-day operations and helping you reach customers across online channels.</p>
            <Link to="/about" className="text-link">Get to know BDS <ArrowRight size={16} /></Link>
          </div>
         </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE DO" title={<>Build it. Manage it.<br />Grow online.</>} description="One partner for your website, marketplace presence, custom tools and ongoing technical support." />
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
            <SectionHeading eyebrow="WHY BERGH" title={<>Digital support<br />that keeps up.</>} description="Straightforward expertise for the decisions behind your digital presence, from the first build to the work that follows." />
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
          <SectionHeading eyebrow="SUPPORT AFTER LAUNCH" title={<>Build a strong start.<br />Keep it running.</>} description="Choose the right project scope, with ongoing hosting and maintenance options available as your business grows." />
          <div className="pricing-card card-featured">
            <span className="pricing-tag">ONGOING SUPPORT</span><h3 className="type-pricing-card">Stay supported after launch.</h3>
            <p className="type-body">Keep your website cared for with hosting, maintenance, updates and practical technical support.</p>
            <ul><li><Check size={16} />Website hosting options</li><li><Check size={16} />Maintenance and updates</li><li><Check size={16} />A clear scope before work begins</li></ul>
            <Link to="/contact" className="button button--primary">Discuss your support needs</Link>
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
