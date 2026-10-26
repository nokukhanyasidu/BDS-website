import { ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data'

const capabilities = ['Discovery & digital strategy', 'Responsive front-end development', 'E-commerce experiences', 'Content management systems', 'Accessibility-conscious design', 'Performance & SEO foundations', 'Third-party integrations', 'Ongoing improvements']

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><span className="eyebrow"><span className="eyebrow-dot" />OUR SERVICES</span><h1 className="type-hero-heading">One good idea<br />can <span>change everything.</span></h1><p className="type-body">Practical digital expertise, considered from the first conversation to the final detail.</p></div>
      </section>
      <section className="service-detail-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="WHAT WE BRING" title={<>The right expertise<br />for your next step.</>} description="Choose a service or combine capabilities into a solution that fits your business." />
          <div className="service-detail-list">{services.map(({ title, description, icon: Icon, number }, index) => (
            <motion.article className="service-detail card-standard" key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <span className="service-detail-number">{number}</span><div className="service-detail-icon"><Icon size={24} /></div><div className="service-detail-copy"><h3 className="type-subheading">{title}</h3><p className="type-body">{description}</p></div><Link to="/contact" aria-label={`Enquire about ${title}`} className="service-detail-link"><ArrowUpRight size={19} /></Link>
            </motion.article>
          ))}</div>
        </div>
      </section>
      <section className="capabilities-section section-pad">
        <div className="container capabilities-layout">
          <SectionHeading eyebrow="CAPABILITIES" title={<>Thought through.<br />Built to work.</>} description="A flexible toolkit to make your digital presence more useful, more reliable and ready to grow." />
          <div className="capability-grid">{capabilities.map((capability) => <div className="capability-item" key={capability}><Check size={16} />{capability}</div>)}</div>
        </div>
      </section>
      <section className="services-note container"><div><span className="eyebrow"><span className="eyebrow-dot" />NOT SURE WHERE TO START?</span><h2 className="type-section-heading">That’s what the first conversation is for.</h2><p className="type-body">Tell us what you’re working towards. We’ll help you find a clear, practical way forward.</p></div><Link to="/contact" className="button button--primary type-button">Talk through your project <ArrowUpRight size={17} /></Link></section>
      <div className="container"><CTA /></div>
    </>
  )
}
