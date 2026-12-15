import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <Brand />
          <p>Building digital experiences.<br />Driving online growth.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          <Link to="/services">Services</Link><Link to="/portfolio">Selected work</Link><Link to="/about">About BDS</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">SAY HELLO</span>
          <a href="mailto:hello@berghdigitalsolutions.co.za">hello@berghdigitalsolutions.co.za <ArrowUpRight size={14} /></a>
          <span className="footer-location">South Africa · Working everywhere</span>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} Bergh Digital Solutions</span>
        <span>Digital growth partner · South Africa <span className="footer-spark">✳</span></span>
      </div>
    </footer>
  )
}
