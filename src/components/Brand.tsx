import { Link } from 'react-router-dom'

type BrandProps = { onClick?: () => void }

export default function Brand({ onClick }: BrandProps) {
  return (
    <Link to="/" className="brand" aria-label="Bergh Digital Solutions home" onClick={onClick}>
      <span className="brand-lockup"><img src={`${import.meta.env.BASE_URL}bds-logo.png`} alt="" width="1000" height="500" /></span>
    </Link>
  )
}
