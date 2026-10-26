import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: string
  centered?: boolean
}

export default function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <motion.div
      className={`section-heading${centered ? ' section-heading--center' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
    >
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2 className="type-section-heading">{title}</h2>
      {description && <p className="type-body">{description}</p>}
    </motion.div>
  )
}
