import { ArrowUpRight, Compass, HeartHandshake, Layers3, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import SectionHeading from '../components/SectionHeading'

const principles = [
  { icon: Compass, title: 'Start with why', text: 'We look for the real need behind the request, then shape the work around what matters most.' },
  { icon: HeartHandshake, title: 'Work together', text: 'The best work is collaborative. We bring your perspective into every important decision.' },
  { icon: Layers3, title: 'Keep it considered', text: 'We value clarity over noise and useful details over decoration for decoration’s sake.' },
  { icon: ShieldCheck, title: 'Build with care', text: 'We make thoughtful technical choices that respect your users, time and investment.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero page-hero--about">
        <div className="hero-grid" aria-hidden="true" />
        <div className="container page-hero-content"><span className="eyebrow"><span className="eyebrow-dot" />ABOUT BERGH DIGITAL SOLUTIONS</span><h1 className="type-hero-heading">Good work starts<br />with <span>good people.</span></h1><p className="type-body">We’re an independent digital studio helping ambitious businesses make their next move online.</p></div>
      </section>
      <section className="about-intro section-pad"><div className="container about-intro-layout"><span className="eyebrow"><span className="eyebrow-dot" />A SMALL STUDIO WITH A CLEAR PURPOSE</span><div><h2 className="type-section-heading">We believe your digital presence should feel like <span>your business at its best.</span></h2><p className="type-body">Bergh Digital Solutions partners with growing businesses to design and build digital experiences that are useful, considered and ready for what comes next. We bring design thinking and technical craft together, making the complex feel clear and the important feel effortless.</p></div></div></section>
      <section className="principles-section section-pad"><div className="container"><SectionHeading eyebrow="WHAT GUIDES US" title="Principles over playbooks." description="Every project is different. These are the things we bring to all of them." /><div className="principles-grid">{principles.map(({ icon: Icon, title, text }, index) => <article className="principle-card card-standard" key={title}><span className="principle-index">0{index + 1}</span><div className="principle-icon"><Icon size={22} /></div><h3 className="type-subheading">{title}</h3><p className="type-body">{text}</p></article>)}</div></div></section>
      <section className="about-capabilities section-pad"><div className="container about-capabilities-layout"><div><SectionHeading eyebrow="HOW WE THINK" title={<>Thoughtful by design.<br />Practical by nature.</>} description="We combine creative problem-solving with modern, reliable web technology to create work that feels right and works hard." /></div><div className="tech-panel card-featured"><span className="tech-panel-label">OUR DIGITAL TOOLKIT</span><div className="tech-tags"><span>React</span><span>TypeScript</span><span>Responsive design</span><span>E-commerce</span><span>Accessible UX</span><span>Performance</span><span>Search foundations</span><span>Integrations</span></div><div className="tech-panel-line" /><p>Technology is a tool, not the point. We choose what fits the problem and helps your team move forward.</p></div></div></section>
      <section className="about-commitment"><div className="container about-commitment-inner"><span className="eyebrow"><span className="eyebrow-dot" />OUR COMMITMENT</span><h2 className="type-section-heading">Make the digital side<br />of business <span>feel simpler.</span></h2><Link to="/contact" className="button button--primary type-button">Let’s get to know each other <ArrowUpRight size={17} /></Link></div></section>
      <div className="container"><CTA /></div>
    </>
  )
}
