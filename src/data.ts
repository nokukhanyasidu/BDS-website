import {
  ArrowUpRight,
  Code2,
  Layers3,
  Lightbulb,
  ShoppingBag,
  Sparkles,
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
    title: 'Web development & e-commerce',
    description: 'Professional business websites and online stores, built to work smoothly across desktop, tablet and mobile.',
    icon: Code2,
    number: '01',
  },
  {
    title: 'Marketplace management',
    description: 'Practical Amazon.co.za and Takealot support, from stronger product listings to advertising and catalogue assistance.',
    icon: ShoppingBag,
    number: '02',
  },
  {
    title: 'Digital solutions & automation',
    description: 'Custom applications, integrations and automated workflows shaped around the way your business operates.',
    icon: Lightbulb,
    number: '03',
  },
  {
    title: 'Hosting & maintenance',
    description: 'Ongoing hosting, updates, security and technical support to help keep your digital presence dependable.',
    icon: Layers3,
    number: '04',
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
    category: 'E-commerce · Fragrance & skincare',
    summary: 'An online storefront featuring Bontle Luxe perfumes, home fragrance and skincare.',
    image: `${import.meta.env.BASE_URL}bontle-luxe-storefront.png`,
    imageAlt: 'Screenshot of the Bontle Luxe storefront homepage, featuring perfume bottles and fragrance, home fragrance and skincare collections',
    accent: 'project-image--bontle',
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
    name: 'Rands Flow',
    category: 'Budgeting tool',
    summary: 'A budgeting tool designed to help users organize their finances.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Finance image used as a visual placeholder until a Rands Flow screenshot is available',
    accent: 'project-image--blue',
  },
]

export const benefits = [
  { title: 'Practical support for small businesses', detail: 'Professional digital help shaped for the needs and realities of growing businesses.', icon: Sparkles },
  { title: 'One partner beyond launch', detail: 'From the first build to hosting, maintenance and marketplace support as your needs change.', icon: ArrowUpRight },
  { title: 'Technology that fits the problem', detail: 'Thoughtful websites, integrations and automation that help your business move forward.', icon: Code2 },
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
  'Marketplace Management (Amazon / Takealot)',
  'Custom Digital Solutions & Automation',
  'Website Hosting & Maintenance',
  'Website Optimisation / Responsive Design',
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
