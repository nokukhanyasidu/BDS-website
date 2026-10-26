import { Link } from 'react-router-dom'

type BrandProps = { onClick?: () => void }

export default function Brand({ onClick }: BrandProps) {
  return (
    <Link to="/" className="brand" aria-label="Bergh Digital Solutions home" onClick={onClick}>
      <span className="brand-mark" aria-hidden="true">B</span>
      <span className="brand-name">BERGH<span className="brand-name-highlight">DIGITAL SOLUTIONS</span></span>
    </Link>
  )
}
