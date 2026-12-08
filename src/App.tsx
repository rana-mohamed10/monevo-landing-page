import { useLayoutEffect } from 'react'
import DashboardApp from './components/dashboard/DashboardApp'
import AppPreview from './components/sections/AppPreview'
import CustomerStories from './components/sections/CustomerStories'
import DownloadCTA from './components/sections/DownloadCTA'
import FeatureShowcase from './components/sections/FeatureShowcase'
import FAQ from './components/sections/FAQ'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import HowItWorks from './components/sections/HowItWorks'
import Footer from './components/layout/Footer'
import AnalyticsShowcase from './components/sections/AnalyticsShowcase'
import ValueStrip from './components/sections/ValueStrip'

function LandingPage() {
  useLayoutEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return
    }

    const sections = document.querySelectorAll<HTMLElement>(
      '#main-content > .section, #main-content > .hero-section',
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    sections.forEach((section) => {
      section.classList.add('motion-reveal')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ValueStrip />
        <FeatureShowcase />
        <AnalyticsShowcase />
        <HowItWorks />
        <AppPreview />
        <CustomerStories />
        <FAQ />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  )
}

function App() {
  const { pathname } = window.location

  if (pathname === '/app' || pathname.startsWith('/app/')) {
    return <DashboardApp pathname={pathname} />
  }

  return <LandingPage />
}

export default App
