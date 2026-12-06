import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import OurWork from './pages/OurWork'
import Contact from './pages/Contact'
import NormalWebsite from './pages/services/NormalWebsite'
import EcommerceWebsite from './pages/services/EcommerceWebsite'
import AppDevelopment from './pages/services/AppDevelopment'
import LogoDesign from './pages/services/LogoDesign'
import BannerDesign from './pages/services/BannerDesign'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="our-work" element={<OurWork />} />
            <Route path="services/website-development/normal" element={<NormalWebsite />} />
            <Route path="services/website-development/ecommerce" element={<EcommerceWebsite />} />
            <Route path="services/application-development" element={<AppDevelopment />} />
            <Route path="services/graphic-design/logo" element={<LogoDesign />} />
            <Route path="services/graphic-design/banner" element={<BannerDesign />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default App
