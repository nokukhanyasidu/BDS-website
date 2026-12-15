import { Compass, HeartHandshake, Layers3, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import SectionHeading from '../components/SectionHeading'

const principles = [
  { icon: Compass, title: 'Start with the need', text: 'We understand the business challenge before choosing a digital solution.' },
  { icon: HeartHandshake, title: 'Work together', text: 'Clear communication keeps you involved in the decisions that matter.' },
  { icon: Layers3, title: 'Keep it practical', text: 'We value useful tools, clear information and dependable technology.' },
  { icon: ShieldCheck, title: 'Stay accountable', text: 'We can support your digital presence beyond launch with ongoing care.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><h1 className="type-hero-heading">Your digital partner<br /><span>for what’s next.</span></h1><p className="type-body">We help small businesses build, manage and grow their presence online.</p></div>
      </section>
      <section className="about-intro section-pad"><div className="container about-intro-layout"><span className="eyebrow"><span className="eyebrow-dot" />A DIGITAL GROWTH & TECHNOLOGY PARTNER</span><div><h2 className="type-section-heading">We help small businesses build a digital presence that is <span>professional, reliable and ready to grow.</span></h2><p className="type-body">Bergh Digital Solutions brings website development, e-commerce, marketplace assistance, custom digital solutions and ongoing technical support together. We’re here to make digital work more accessible and useful for the businesses we serve.</p></div></div></section>
      <section className="principles-section section-pad"><div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="Principles over playbooks." description="Every project is different. These are the things we bring to all of them." /><div className="principles-grid">{principles.map(({ icon: Icon, title, text }, index) => <article className="principle-card card-standard" key={title}><span className="principle-index">0{index + 1}</span><div className="principle-icon"><Icon size={22} /></div><h3 className="type-subheading">{title}</h3><p className="type-body">{text}</p></article>)}</div></div></section>
      <section className="about-capabilities section-pad"><div className="container about-capabilities-layout"><div><SectionHeading eyebrow="HOW WE THINK" title={<>Thoughtful by design.<br />Practical by nature.</>} description="We combine creative problem-solving with modern, reliable web technology to create work that feels right and works hard." /></div><div className="tech-panel card-featured"><span className="tech-panel-label">OUR DIGITAL TOOLKIT</span><div className="tech-tags"><span>Responsive websites</span><span>E-commerce</span><span>Amazon & Takealot</span><span>Business automation</span><span>Custom applications</span><span>Hosting & maintenance</span><span>Integrations</span><span>Technical support</span></div><div className="tech-panel-line" /><p>Technology is a tool, not the point. We choose what fits the problem and helps your team move forward.</p></div></div></section>
      <section className="about-commitment"><div className="container about-commitment-inner"><span className="eyebrow"><span className="eyebrow-dot" />OUR COMMITMENT</span><h2 className="type-section-heading">Building digital experiences.<br /><span>Driving online growth.</span></h2><Link to="/contact" className="button button--primary type-button">Let’s talk about your business</Link></div></section>
      <div className="container"><CTA /></div>
    </>
  )
}
