import {
  ArrowUpRight,
  Code2,
  Layers3,
  Lightbulb,
  ShoppingBag,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  title: string
  description: string
  icon: LucideIcon
  number: string
}

export const services: Service[] = [
  {
    title: 'Web development',
    description: 'Fast, responsive websites engineered around your goals, your customers and the way your business actually works.',
    icon: Code2,
    number: '01',
  },
  {
    title: 'E-commerce',
    description: 'Thoughtful online stores that make discovering, trusting and buying from your brand feel effortless.',
    icon: ShoppingBag,
    number: '02',
  },
  {
    title: 'UI/UX design',
    description: 'Clear, considered digital experiences that turn complexity into a natural next step for your users.',
    icon: Layers3,
    number: '03',
  },
  {
    title: 'Custom digital solutions',
    description: 'Bespoke tools and integrations designed for the real-world challenges behind your business.',
    icon: Lightbulb,
    number: '04',
  },
  {
    title: 'Website optimisation',
    description: 'Sharper performance, accessibility and search foundations for a better experience at every touchpoint.',
    icon: Zap,
    number: '05',
  },
]

export type Project = {
  name: string
  category: string
  summary: string
  image: string
  imageAlt: string
  accent: string
}

export const projects: Project[] = [
  {
    name: 'Bontle Luxe',
    category: 'Project showcase',
    summary: 'Approved project overview to be added before publication.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Illustrative fashion image used as a visual placeholder, not a project screenshot',
    accent: 'project-image--rose',
  },
  {
    name: 'Nox Emporium',
    category: 'Project showcase',
    summary: 'Approved project overview to be added before publication.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Illustrative retail image used as a visual placeholder, not a project screenshot',
    accent: 'project-image--gold',
  },
  {
    name: 'Randsflow',
    category: 'Project showcase',
    summary: 'Approved project overview to be added before publication.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Illustrative finance image used as a visual placeholder, not a project screenshot',
    accent: 'project-image--blue',
  },
]

export const benefits = [
  { title: 'Built around your business', detail: 'No off-the-shelf thinking. Every decision starts with your goals and your people.', icon: Sparkles },
  { title: 'A clear, collaborative process', detail: 'You stay in the loop from first conversation through launch and beyond.', icon: ArrowUpRight },
  { title: 'Designed to grow with you', detail: 'A considered technical foundation that’s ready for what comes next.', icon: Code2 },
]

export const processSteps = [
  { number: '01', title: 'Discover', detail: 'We get to know your business, your audience and what success looks like.' },
  { number: '02', title: 'Define', detail: 'Together, we shape the scope, priorities and a clear plan of action.' },
  { number: '03', title: 'Design & build', detail: 'We craft, develop and refine your solution with your feedback throughout.' },
  { number: '04', title: 'Launch & support', detail: 'We launch with care, then help you make the most of your new digital home.' },
]

export const serviceOptions = [
  'Website Development',
  'E-commerce Development',
  'Custom Digital Solutions',
  'Website Optimisation',
  'Other',
] as const

export type ServiceOption = (typeof serviceOptions)[number]

export const budgetOptions = [
  'R2,500 – R5,000',
  'R5,001 – R10,000',
  'R10,001 – R20,000',
  'R20,001 – R50,000',
  'R50,000+',
  'Not Sure Yet',
] as const

export type BudgetOption = (typeof budgetOptions)[number]
