import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section className="cta-band card-featured">
      <div className="cta-glow" aria-hidden="true" />
      <div className="cta-copy">
        <span className="eyebrow"><span className="eyebrow-dot" />BUILDING DIGITAL EXPERIENCES · DRIVING ONLINE GROWTH</span>
        <h2 className="type-section-heading">Your next move.<br /><span>Online and onward.</span></h2>
      </div>
      <Link to="/contact" className="button button--light">Tell us what you’re building</Link>
    </section>
  )
}
