import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="cta-band card-featured">
      <div className="cta-glow" aria-hidden="true" />
      <div className="cta-copy">
        <span className="eyebrow"><span className="eyebrow-dot" />YOUR NEXT CHAPTER STARTS HERE</span>
        <h2 className="type-section-heading">Let’s make something<br /><span>meaningful.</span></h2>
      </div>
      <Link to="/contact" className="button button--light">Tell us what you’re building <ArrowUpRight size={17} /></Link>
    </section>
  )
}
