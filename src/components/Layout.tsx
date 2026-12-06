import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import AmbientBackground from './ui/AmbientBackground'

const Layout = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#fcfcfd] text-slate-900 overflow-x-hidden selection:bg-indigo-500/20 selection:text-indigo-950">
      {/* Global Ambient Animated Technology Background */}
      <AmbientBackground />

      <Header />
      <main className="relative z-10 flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
