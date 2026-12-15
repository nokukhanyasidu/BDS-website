import { ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data'

const capabilities = ['Responsive business websites', 'Online stores & checkout', 'Amazon.co.za listing support', 'Takealot seller assistance', 'Marketplace advertising help', 'Custom apps & workflow automation', 'Hosting, updates & security', 'Ongoing technical support']

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><h1 className="type-hero-heading">Digital foundations.<br /><span>Room to grow.</span></h1><p className="type-body">Practical websites, marketplace support, custom tools and ongoing care for small businesses.</p></div>
      </section>
      <section className="service-detail-section section-pad">
        <div className="container">
          <SectionHeading eyebrow="FOUR PRACTICAL SERVICE PILLARS" title={<>The right support<br />for your next step.</>} description="Build your online presence, reach more customers and keep the technology behind your business working." />
          <div className="service-detail-list">{services.map(({ title, description, icon: Icon, number }, index) => (
            <motion.article className="service-detail card-standard" key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
              <span className="service-detail-number">{number}</span><div className="service-detail-icon"><Icon size={24} /></div><div className="service-detail-copy"><h3 className="type-subheading">{title}</h3><p className="type-body">{description}</p></div><Link to="/contact" aria-label={`Enquire about ${title}`} className="service-detail-link"><ArrowUpRight size={19} /></Link>
            </motion.article>
          ))}</div>
        </div>
      </section>
      <section className="capabilities-section section-pad">
        <div className="container capabilities-layout">
          <SectionHeading eyebrow="CAPABILITIES" title={<>Built to work.<br />Ready to grow.</>} description="The practical details behind a more useful, reliable and connected digital business." />
          <div className="capability-grid">{capabilities.map((capability) => <div className="capability-item" key={capability}><Check size={16} />{capability}</div>)}</div>
        </div>
      </section>
      <section className="services-note container"><div><span className="eyebrow"><span className="eyebrow-dot" />NOT SURE WHERE TO START?</span><h2 className="type-section-heading">Let’s find the practical next step.</h2><p className="type-body">Tell us where your business is going and we’ll help shape a clear way forward.</p></div><Link to="/contact" className="button button--primary type-button">Talk through your project</Link></section>
      <div className="container"><CTA /></div>
    </>
  )
}
