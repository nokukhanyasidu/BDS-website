import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'

const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Bergh Digital Solutions — Building digital experiences. Driving online growth.',
    description: 'Websites, e-commerce, Amazon and Takealot marketplace assistance, custom digital solutions, hosting and maintenance for South African small businesses.',
  },
  '/services': {
    title: 'Digital Services | Bergh Digital Solutions',
    description: 'Explore website development, e-commerce, Amazon and Takealot marketplace management, digital automation, hosting and maintenance from BDS.',
  },
  '/portfolio': {
    title: 'Selected Work | Bergh Digital Solutions',
    description: 'Explore selected digital experience showcases from Bergh Digital Solutions.',
  },
  '/about': {
    title: 'About BDS | Bergh Digital Solutions',
    description: 'Meet Bergh Digital Solutions: an independent South African studio creating thoughtful digital experiences.',
  },
  '/contact': {
    title: 'Contact | Bergh Digital Solutions',
    description: 'Start a conversation about your next website, e-commerce project or digital product with Bergh Digital Solutions.',
  },
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const metadata = pageMetadata[location.pathname] ?? pageMetadata['/']
    document.title = metadata.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    description?.setAttribute('content', metadata.description)
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    ogTitle?.setAttribute('content', metadata.title)
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    ogDescription?.setAttribute('content', metadata.description)
    const pageUrl = new URL(import.meta.env.BASE_URL, window.location.origin)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    canonical?.setAttribute('href', pageUrl.href)
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    const routeUrl = new URL(pageUrl)
    if (location.pathname !== '/') routeUrl.hash = location.pathname
    ogUrl?.setAttribute('content', routeUrl.href)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
